const jwt = require("jsonwebtoken");
const signaccesstokens = (payload)=>{
    jwt.sign(
      payload,
      process.env.JWT_ACCESS_SECRET,
      { expiresIn: JWT_ACCESS_EXPIRES }
    );
}

const signrefreshtokens = (payload)=>{
    jwt.sign(
      payload,
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: JWT_REFRESH_EXPIRES }
    );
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