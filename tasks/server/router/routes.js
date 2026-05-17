const express=require("express");
const adish = require("../controllers/userControllers");
const router=express.Router();
const myValidator=require("../validator/validator");
const validate=require("../middlewares/validation-middleware");
const authMiddleware=require("../middlewares/auth-middleware");

//Routes
router.route("/").get(adish.home);
router.route("/register").post(validate(myValidator.signupSchema),adish.register);
router.route("/login").post(validate(myValidator.loginSchema),adish.login);
router.route("/users").get(authMiddleware,adish.userDetail);

module.exports=router;