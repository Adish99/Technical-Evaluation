const express=require("express");
const bcrypt=require("bcryptjs");
const user=require("../models/userModels.js");

//Home controller
const home=async(req,res)=>{
    try{
res.status(200).send("<h1> Home Page</h1>");
    }catch(error){
        res.status(400).send(error);
        console.log(error);
    }
}

//Register controller
const register=async(req,res,next)=>{
    try{  
       const {username,email,phone,password}=req.body; 
const isExists=await user.findOne({email});
if(isExists){
  return  res.status(400).json({message:"Email already registered!"});
}

//hash password
const salt_round=10;
const hash_password=await bcrypt.hash(password,salt_round);

const registered=await user.create({username,email,phone,password});
    res.status(201).json({
        user:registered,
        message:"Registration Successful.",
        userId:registered._id.toString(),
        token:await registered.generateToken()
    });
    console.log(`${registered.username} password is ${password}`);
    }catch(err){      
next(err);
    }
}

//Login Controller
const login=async(req,res,next)=>{
try{
const {email,password}=req.body;
const userExists=await user.findOne({email});
if(!userExists){
  return  res.status(401).json({message:"Invalid credentials for login"});
}
//const isPasswordMatched=await bcrypt.compare(password,userExists.password);
//comparePassword is custom metods created by methods instances in our userSchema
const isPasswordMatched=await userExists.comparePassword(password);
if(isPasswordMatched){
  res.status(200).json({
        message:"Login Successful.",
        userId:userExists._id.toString(),
        token:await userExists.generateToken()
    });  
    console.log(`Welcome dear ${userExists.username}`) 
}


else{
    res.status(401).json({message:"Invalid Email or Password"});
}
}catch(error){
    const err={
        status:400,
        message:error
    }
next(err);
}
}

//To send user data from backend <user logic>
const userDetail=async(req,res)=>{
    try{
        const userData=req.user;
        console.log(userData);
        res.status(200).json({
           userdata:userData
        });
    }catch(error){
        console.log("Error from user route",error);
    }
}

const updateController=async(req,res)=>{
    try{
        const id=req.params.id;
        const uData=await User.updateOne({_id:id});
        return res.status(200).json({msg:"Update Successful"})
    }catch(error){
        console.log(error);
    }
}

const deleteController=async(req,res)=>{
    try{
        const id=req.params.id;
        const dData=await User.deleteOne({_id:id});
        return res.status(200).json({msg:"Delete Successful"});
    }catch(error){
        console.log(error);
    }
}

module.exports={home,register,login,userDetail,deleteController,updateController};