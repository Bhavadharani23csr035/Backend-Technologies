const express = require('express');
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const connectDB = require("./Connection/Connect");

const app = express();
app.use(express.json());//express la json run aagaraku
//require('./Connection/Connect');
app.use(cookieParser());


const StudentRouter = require('./Routes/StudentRoute');
const CourseRoute=require('./Routes/CourseRoute');
const AdminRoute=require('./Routes/AdminRoute');




app.use('/',StudentRouter);
app.use('/',CourseRoute);
app.use('/',AdminRoute);


connectDB().then(()=>{
    app.listen(5555,()=>{
console.log("http://localhost:5555")
console.log("port connected")
})
})






// app.listen(5555,()=>{
// console.log("http://localhost:5555")
// console.log("port connected")
// })