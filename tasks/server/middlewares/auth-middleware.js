//Task 6


const jwt=require("jsonwebtoken");
const user = require("../models/userModels");

const authMiddleware=async(req,res,next)=>{

const token=req.header("Authorization");

if(!token){
    //If you attempt to use an expired token, you will receive a 401 unauthorized http resopnse.
    return res.status(401).json({message:"Token has not provided yet!"});
}

//Assuming token is in the format "Brearer" <jwtToken,now removing the brearer prefix
const orgToken=token.replace("Bearer","").trim();
console.log("Token from authMiddleware",orgToken);
try{
    //Now verifying the user token for authorization
    const verifiedData=jwt.verify(orgToken,process.env.SECRET_KEY);
    const userData=await user.findOne({email:verifiedData.email}).select({password:0});

    //console.log(userData);
      if (!userData) {
      return res.status(401).json({ message: "User not found in DB!" });
    }

    //Custom req properties
    req.user=userData;
    req.token=token;
    req.userId=userData._id
next();
}catch(error){
    console.log("Error from auth-middleware",error);
}
}


module.exports=authMiddleware;