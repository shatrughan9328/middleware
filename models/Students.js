
const mongoose=require('mongoose');
const studentSchema=mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:['active','inactive'],
        default:'active'
    },
    picture:{
        type:String,
    }
},{
    timestamps:true
});
module.exports=mongoose.model('Students',studentSchema);