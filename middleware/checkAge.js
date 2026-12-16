const checkAge=(req,res,next)=>{
    try{
            const {age}=req.body;
            if(age>=18){
                next();
            }else{
                return res.json({msg:"You are under age"});
            }

    }catch(er){
        console.log(er);
        res.status(500).json({msg:"server Crashed"});
    }
}
module.exports=checkAge;