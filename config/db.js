const mongoose=require('mongoose');
const MongoDB=()=>{
    mongoose.connect(process.env.MONGO_URI).then(()=>{
        console.log("db connected");
    }).catch(()=>{
        console.log("db is not connected");
    })
}

module.exports=MongoDB;