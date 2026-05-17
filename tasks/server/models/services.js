const mongoose=require("mongoose");

//Schema creation for my services page
const serviceSchema=new mongoose.Schema({
    service:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    provider:{
        type:String,
        required:true
    }
});

//Model creation 
const Service=new mongoose.model("Service",serviceSchema);

module.exports=Service;