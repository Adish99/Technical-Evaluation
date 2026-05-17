const express=require("express");
const router=express.Router();
const contactFrom=require("../controllers/contactForm");

//Route
router.route("/contact").post(contactFrom);

module.exports=router;