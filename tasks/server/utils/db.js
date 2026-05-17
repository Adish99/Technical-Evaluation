const mongoose=require("mongoose");
const URI=process.env.MONGODB_URI;
//To connect mongoose with database
//mongoose.connect(URI);
const connectionDb=async()=>{
    try{
        await mongoose.connect(URI);
        console.log("Connection successfull");
    }catch(error){
        console.log("No connection!");
        process.exit(0);
    }
}
module.exports=connectionDb;