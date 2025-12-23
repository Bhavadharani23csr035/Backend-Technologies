const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const StudentModel = require("../Model/StudentModel");
const jwt = require('jsonwebtoken');


router.post('/adminlogin',async(req,res)=>{
    try{
        const {email,password}=req.body;
        const user= await StudentModel.findOne({email:email});
        if(user.role !== 'admin')
        {
            return res.send("access denied");
        }

        const verify=await bcrypt.compare(password,user.password);
        console.log(verify)
        const ispassword=user.password===password;
        //console.log(ispassword)
        if(password===false){
            return res.json("invalid Credientials");
        }
        const token = await jwt.sign({userId:user._id},"BACKEND1812");
        console.log(token);
        res.json(`message:${user.name}  login sucessfully!`);
        
        }
        catch(error){
            res.json({message:error.message});
        }
});


router.patch("/assigncourse/:SID",async(req,res)=>{
    try{
        const {SID} = req.params;
        console.log(SID);
        const {courseId} = req.body;
        const student = await StudentModel.findById(SID);
        if(!student)
        {
            return res.json("no students found");
        }
        const assign = await StudentModel.findByIdAndUpdate(SID,{AssignedCourses:courseId});
        res.json("course assigned successfully!")
    }catch(error)
    {
        res.json({message:error.message});
    }
})
module.exports = router;

