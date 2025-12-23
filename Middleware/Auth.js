const jwt = require('jsonwebtoken');
const mongoose = require("mongoose");
const StudentModel = require("../Model/StudentModel");
const auth = async(req,res,next)=>{
    try{
        const {token} = req.cookies;
        console.log(token);
        if(!token){
            return res.json("no token found");
        }
        const decoded = await jwt.verify(token,"BACKEND1812");
        console.log(decoded);
        if(!decoded)
        {
            return res.json("invalid token");
        }
        const {userId} = decoded;
        const userdata = await StudentModel.findById(userId);
        console.log(userdata);
        if(!userdata)
        {
            return res.json("no student found");
        }
        req.user = userdata;
        req.role = userdata.role;
        next();
    }catch(error)
    {
        res.send(error.message);
    }
}
module.exports = auth;
