const createError = require("http-errors");
const User = require("../models/User.model");
const {signaccesstokens, signrefreshtokens, verifyRefreshToken} = require("../utils/jwt");
const { ok, created } = require("../utils/apiResponse");
const cookieOpts = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
};
const register =async (req,res)=>{
    try {
        const {name,email,password,role} = req.body;
        if(!name || !email || !password || !role){
            return res.status(400).json({message:"All fields are required"});
        }

        const exist = User.findOne({email});
        if(exist) throw createError(409,"User already exist");

        const user = await User.create({name,email,password,role});
        return created(res,{user:{id:user._id,name:user.name,email:user.email,role:user.role}},'User registered successfully');

    } catch (error) {
        return res.status(500).json({message:error.message});
    }
}


const login = async (req,res)=>{
    try {
        const {email,password} = req.body;
        const user = await User.findOne({email});
        if(!user) throw createError(404,"User not found");
        if(!user || !(await user.comparepassword(password))) throw createError(401,"Invalid credentials");

        const payload  = {id:user._id, role:user.role};
        const accesstoken = signaccesstokens(payload);
        const refreshtoken = signrefreshtokens(payload);
        user.tokens.push(refreshtoken);
        await user.save();


        res.cookie('accesstoken',accesstoken,{...cookieOpts,maxAge:15*60*1000});
        res.cookie('refreshtoekn',refreshtoken,{...cookieOpts,maxAge:7*24*60*60*1000})

        return ok(res,{user:{id:user._id,name:user.name,email:user.email,role:user.role}},'logged in');

    } catch (error) {
        res.status(500).json({message:error.message});
    }
}

module.exports={login,register};

