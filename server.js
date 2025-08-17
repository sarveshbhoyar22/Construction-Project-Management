const express = require("express");
const app = express();
const dotenv = require("dotenv");
dotenv.config();
const port = process.env.PORT || 5000;
const connectdb = require("./config/db");

 
app.get("/",(req,res)=>{
    res.send('hello world my backend is running');
})

connectdb();

app.listen(port,(req,res)=>{
    console.log(`App is listening on port http://localhost:${port} `);
})