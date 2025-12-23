const mongoose = require("mongoose");
const CourseSchema = new mongoose.Schema({
    name:{type:String,required:true},
});

const CourseModel = mongoose.model("course",CourseSchema);

module.exports = CourseModel;