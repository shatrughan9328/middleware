const express=require('express');
const dotenv=require('dotenv');
dotenv.config();
const MongoDB=require('./config/db');

MongoDB();


const app=express();
app.use(express.json()); // middleware
app.use('/api/student',require('./routes/studentRoute'));


app.listen(process.env.PORT,(req,res)=>{
    console.log("server started");
})