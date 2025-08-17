const crypto = require("crypto");

const ALGO = "aes-256-cbc";
const KEY = crypto.createHash('sha256').update(String(process.env.JWT_ACCESS_SECRET)).digest('base64');

export const encrypt = (plainText)=>{
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv(ALGO,KEY,iv);
    const enc = Buffer.concat([cipher.update(String(plainText),'utf8'),cipher.final()]);
    const tag = cipher.getAuthTag();
    return Buffer.concat([iv,tag,enc]).toString('base64');
}

export const dcrypt = (cipherTextB64)=>{
    const buf = Buffer.from(cipherTextB64,'base64');
    const iv = buf.subarray(0,12);
    const tag = buf.subarray(12,28);
    const data = buf.subarray(28);
    const decipher = crypto.createDecipheriv(ALGO,KEY,iv);
    decipher.setAuthTag(tag);
    const dec =  Buffer.concat([decipher.update(data),decipher.final()]);
    return dec.toString('utf8');   

}