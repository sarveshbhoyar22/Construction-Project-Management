const jwt = require("jsonwebtoken");
const signaccesstokens = (payload)=>{
    const token = jwt.sign(
      payload,
      process.env.JWT_ACCESS_SECRET,
      { expiresIn: process.env.JWT_ACCESS_EXPIRES }
    );
    return token;
}

const signrefreshtokens = (payload)=>{
    const token = jwt.sign(
      payload,
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: process.env.JWT_REFRESH_EXPIRES }
    );
    return token;
}
const verifyAccessToken = (token) =>
  jwt.verify(token, process.env.JWT_ACCESS_SECRET);
 

const verifyRefreshToken = (token) =>
  jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    

module.exports = {
  signaccesstokens,
  signrefreshtokens,
  verifyAccessToken,
  verifyRefreshToken,
};