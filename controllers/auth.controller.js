const createError = require("http-errors");
const User = require("../models/User.model");
const {signaccesstokens, signrefreshtokens, verifyRefreshToken, verifyAccessToken} = require("../utils/jwt");
const { ok, created } = require("../utils/apiResponse");

const cookieOpts = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
};
const register =async (req,res)=>{
    try {
        const {name,email,password,role} = req.body;
        if(!name || !email || !password ){
            return res.status(400).json({message:"All fields are required"});
        }

        const exist = await User.findOne({email});
        
        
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
        const user = await User.findOne({email}).select("+password");
        if(!user) throw createError(404,"User not found");
        if(!user || !(await user.comparePassword(password))) throw createError(401,"Invalid credentials");

        const payload  = {id:user._id, role:user.role};
        const accessToken = signaccesstokens(payload);
        const refreshToken = signrefreshtokens(payload);
        
        await User.findByIdAndUpdate(user.id, {
          $push: { tokens: refreshToken },
        });


        res.cookie('accessToken',accessToken,{...cookieOpts,maxAge:15*60*1000});
        res.cookie('refreshToken',refreshToken,{...cookieOpts,maxAge:7*24*60*60*1000})

        return ok(res,{user:{id:user._id,name:user.name,email:user.email,role:user.role}},'logged in');

    } catch (error) {
        res.status(500).json({message:error.message});
        console.log(error.message);
    }
}


const refresh = async (req,res)=>{
    try {
        const token = req.cookies?.refreshToken;
        if(!token) throw createError(401,"Unauthorized");
        const payloads = verifyRefreshToken(token);
        const user = await User.findById(payloads.id);
        if(!user || !user.tokens.includes(token)) throw createError(401,"Unauthorized");
        const accessToken = signaccesstokens({id:user._id,role:user.role});

        res.cookie('accessToken',accessToken,{...cookieOpts})
        return ok(res,{user:{id:user._id,name:user.name,email:user.email,role:user.role}},'refreshed');

    } catch (error) {
        res.status(500).json({message:error.message});
        console.log("error in refresh page",error.message);
    }
}


const logout = async (req,res)=>{
    try {
        const token = req.cookies?.refreshToken;
        if(token){
            const payload = verifyRefreshToken(token);
            await User.findOne(payload.id,{$pull:{tokens:token}});
        }

        res.clearCookie('accessToken');
        res.clearCookie('refreshToken');
        return ok(res,{},"logged out");


    } catch (error) {
        res.status(500).json({message:error.message});
        console.log("error in logout",error.message);
    }
}

module.exports={login,register,refresh,logout};

