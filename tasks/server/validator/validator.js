const {z} =require("zod");

//Creating an object schema

const loginSchema=z.object({
    email:z
    .string({required_error:"Email is required"})
    .trim()
    .email({message:"Invalid email format!"}),
    password: z
    .string({ required_error: "Password is required" })
    .trim()
    .min(5, { message: "Password must be at least 5 characters" })
});


const signupSchema=loginSchema.extend({
    username:z
    .string({required_error:"Name is required"})
    .trim()
    .min(3,{message:"Name must be of 3 letters"})
    .max(255,{message:"Name must be less that 255"}),
phone:z
.string({required_error:"Phone is required"})
.trim()
.nonempty()
.min(10,{message:"Phone Number must minimum of 10 digits"})
.max(10,{message:"Phone Number must be maximum of 10 digits"}),
});


module.exports={signupSchema,loginSchema};