const mongoose = require("mongoose");
const express = require('express');
const app = express();

async function connectDB(){
await mongoose.connect("mongodb+srv://bhavadharani:bhava2402@cluster0.p3wqwcq.mongodb.net/backend").then(()=>{
    console.log("Mongodb connected.")

}).catch((error)=>{
    console.log(error);
})
}
module.exports = connectDB;
