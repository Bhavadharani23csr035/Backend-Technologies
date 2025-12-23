const express = require('express');
const router = express.Router();
const mongoose = require("mongoose");
const CourseModel = require("../Model/CourseModel");
const auth = require("../Middleware/Auth");
const app = express();

app.use(express.json());


const courses = [{
    id:1,
    name:"C Programming",
    
},
{
    id:2,
    name:"Python Programming",
    
}];





router.get('/get',auth,(req,res)=>{
    console.log("get method");
    res.send("get");
});

router.get('/course',auth,async(req,res)=>{
    try{
        const course = await CourseModel.find();
        res.send(course);
    }catch(error)
    {
        res.send(error.message);
    }
});

router.get("/course/:id",auth,async(req,res)=>{
    try{
        const {id} = req.params;
        const course = await CourseModel.find(id);
        if(!course){
            return res.json({message: "no course found"});
        }
        res.json({message:"all courses",data:course});
    }catch(error)
    {
        res.json({message:error.message});
    }
});


router.delete('/deleteCourse/:id',auth,async(req,res)=>{
    try{
        const {id} = req.params;
        const deleted = await CourseModel.findByIdAndDelete(id)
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


router.post('/addCourse',async(req,res)=>{
    try{
        const {name}=req.body;
    const newCourse = CourseModel({
        name
    })
    await newCourse.save()
    res.send(newCourse);
    }catch(error){
        res.send(error.message);
    }
});


router.put('/replaceCourse/:id',auth,async(req,res)=>{
    try{
        const {id} = req.params;
        const {name} = req.body;
        const updated = await CourseModel.findByIdAndUpdate(id,{name});
        res.json({message:"updated successfully",data:updated})
    }catch(error)
    {
        res.send(error.message);
    }
});
module.exports = router;



