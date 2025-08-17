const createError = require("http-errors");
const {verifyAccessToken} = require("../utils/jwt")
const User = require("../models/User.model");

const auth = async(req,res,next)=>{
    try {
      const bearer = req.headers.authorization?.split(' ')[1];
      const cookieToken = req.cookies?.accessToken;
      const token = bearer || cookieToken;
      if(!token) throw createError(401,"Unauthorized auth");
        // console.log(token);
        const payload = verifyAccessToken(token);
        const user = await User.findById(payload.id).select("-password");
        if(!user) throw createError(401,"Unauthorized auth");
        req.user = user;
        next();

    } catch (error) {
        console.log("error in auth middleware",error.message);
        // return res.status(500).json({message:error.message});

        
    }
}

module.exports = auth;
