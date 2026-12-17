const express=require('express');
const dotenv=require('dotenv');
dotenv.config();
const MongoDB=require('./config/db');

MongoDB();


const app=express();
app.use(express.json()); // middleware
app.use('/api/student',require('./routes/studentRoute'));
app.use('/api/upload',express.static('upload'));

app.listen(process.env.PORT,(req,res)=>{
    console.log("server started is running on http://localhost:" + process.env.PORT + "/");
})