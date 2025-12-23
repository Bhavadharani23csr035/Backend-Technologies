const express = require('express');
const router = express.Router();
const app=express()
const mongoose = require("mongoose");
const bcrypt = require('bcrypt');
const validator = require('validator');
const StudentModel = require("../Model/StudentModel");
const jwt = require('jsonwebtoken');
const auth = require("../Middleware/Auth");





//signup route
router.post("/signup",async(req,res)=>{
    try{
        const {name,email,password,dept,age,role} = req.body;
        if(!validator.isEmail(email)){
            return res.json("Invalid email");
        }
        if(!validator.isStrongPassword(password)){
            return res.json("password is not strong");
        }
        const hashedpassword = await bcrypt.hash(password,10);
        const signupstudent = new StudentModel({
            name,
            email,
            password:hashedpassword,
            dept,
            age,
            role
        });
        await signupstudent.save();
        res.json({message:"student registered successfully!",data:signupstudent})
    }catch(error)
    {
        res.send(error.message);
    }
});



router.post('/login',async(req,res)=>{
    try{
        const {email,password}=req.body;
        const user= await StudentModel.findOne({email:email});
        if(!user)
        {
            return res.status(401).json({message: "invalid credentials"});
        }
        if(user.role !== 'student')
        {
            return res.send("access denied");
        }
        const verify=await bcrypt.compare(password,user.password);
        console.log(verify)
        const ispassword=user.password===password;
        //console.log(ispassword)
        if(!verify){
            return res.json("invalid Credientials");
        }
        const token = await jwt.sign({userId:user._id},"BACKEND1812")
        console.log(token);
        res.cookie("token",token);
        res.json(`message:${user.name}  login sucessfully!`);
        
        }
        catch(error){
            res.json({message:error.message});
        }
})




// app.use(express.json());

// function checkname(req,res,next){
//     if(true){
//         next();
//     }else{
//         throw new Error("name not")
//     }
// }


router.get('/get',auth,(req,res)=>{
    console.log("get method");
    res.send("get");
});
router.get('/student',auth,async(req,res)=>{
    try{
        const student = await StudentModel.find();
        res.send(student);
    }catch(error)
    {
        res.send(error.message);
    }
});

//get student by id


router.get("/student/:id",async(req,res)=>{
    try{
        const loggeduser = req.user;
        console.log(loggeduser);
        const {id} = req.params;
        // if(!loggeduser != id)
        // {
        //     return res.json("access denied");
        // }
        const student = await StudentModel.findById(id);
        if(!student){
            return res.json({message: "no student found"});
        }
        res.json({message:"all students",data:student});
    }catch(error)
    {
        res.json({message:error.message});
    }
});

router.delete('/delete/:id',auth,async(req,res)=>{
    try{
        const {id} = req.params;
        const deleted = await StudentModel.findByIdAndDelete(id)
        if(!deleted)
        {
            return res.json({message: "no student found"})
        }
    res.send(deleted);
    }catch(error)
    {
        res.send(error.message);
    }
});

// app.use('/',(req,res)=>{
//     res.send("Welcome to express js");
// });


// router.post('/add',async(req,res)=>{
//     try{
//         const {name,email,dept,age}=req.body;
//     const newStudent = StudentModel({
//         name,
//         email,
//         dept,
//         age
//     })
//     await newStudent.save()
//     res.send(newStudent);
//     }catch(error){
//         res.send(error.message);
//     }
// });


router.put('/replace/:id',auth,async(req,res)=>{
    try{
        const {id} = req.params;
        const {name,email,dept,age} = req.body;
        const updated = await StudentModel.findByIdAndUpdate(id,{name,email,dept,age});
        res.json({message:"updated successfully",data:updated})
    }catch(error)
    {
        res.send(error.message);
    }
});

router.get("/studentcourse/:SID",async(req,res)=>{
    try{
        const {SID} = req.params;
        const data = await StudentModel.findById(SID).populate("AssignedCourses");
        res.json({message:"student courses",data:data})
    }catch(error)
    {
        res.json({message:error.message});
    }
})
module.exports = router;



