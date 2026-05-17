const mongoose=require("mongoose");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");

//Schema creation
const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    phone:{
        type:String,
    },
    password:{
        type:String,
        required:true
    },
    isAdmin:{
        type:Boolean,
        default:false
    }
});
//Secure user's password by bcrypt.js
userSchema.pre("save",async function(next){
    console.log("pre method's data:",this);
   if(!this.isModified("password")){
     return next();
   }
   try{
    const salt_round=await bcrypt.genSalt(10);
    const hash_password=await bcrypt.hash(this.password,salt_round);
    this.password=hash_password;
    next();
   }catch(error){
    next(error);
   }
})

//Login password check
userSchema.methods.comparePassword=async function(password){
    return bcrypt.compare(password,this.password);
}

//json web token
userSchema.methods.generateToken=async function(){
    try{
       return jwt.sign({
        userId:this.id.toString(),
        email:this.email,
        isAdmin:this.isAdmin
       },
       process.env.SECRET_KEY,
       {
        expiresIn:"30d"
       }
    )
}catch(error){
    console.log(error);
}
}

//Model or Collection creation
const user=new mongoose.model("User",userSchema);

module.exports=user;