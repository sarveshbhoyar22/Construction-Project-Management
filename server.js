const express = require("express");
const app = express();
const dotenv = require("dotenv");
dotenv.config();
const port = process.env.PORT || 5000;
const connectdb = require("./config/db");
const router = require("./routes/route");
const cookieParser = require("cookie-parser");
 

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.get("/",(req,res)=>{
    res.send('hello world my backend is running');
})


app.use('/api',router);


connectdb();

app.listen(port,(req,res)=>{
    console.log(`App is listening on port http://localhost:${port} `);
})