const mongoose = require("mongoose");
const StudentSchema = new mongoose.Schema({
    
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    dept:{type:String,required:true},
    age:{type:Number,required:true},
    role:{type:String,enum:['student','admin'],required:true},
    AssignedCourses:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'course'
    }]
},
{timestamps:true});

const StudentModel = mongoose.model("student",StudentSchema);

module.exports = StudentModel