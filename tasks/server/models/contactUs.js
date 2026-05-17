const mongoose=require("mongoose");

//Schema creation for our Contact-Us page
const contactSchema=new mongoose.Schema({
    username:{type:String,required:true},
    email:{type:String,required:true},
    message:{type:String,required:true}
});

//Model creation
const Contact=new mongoose.model("Contact",contactSchema);

module.exports=Contact;