import { useEffect, useState } from "react";
import "../components/UI/contact.css";
import { useAuth } from "../store/auth";
import { toast } from "react-toastify";

export const Contact=()=>{
    const [userInput,setUserInput]=useState({
        username:"",
        email:"",
        message:""
    });

    const {userData}=useAuth();

   useEffect(()=>{
 if(userData){
        setUserInput((prev)=>{
            return {
                ...prev,
            username:userData?.username ?? "",
            email:userData.email ?? "",
          message:""  
     };
 })
 }
   },[userData]);


    const handleInput=(e)=>{
        const {name,value}=e.target;
        setUserInput({
            ...userInput,
            [name]:value
        });
    };

const handleSubmit=async(e)=>{
     e.preventDefault();
    try{
     const res=await fetch("http://localhost:3000/form/contact",{
       method:"POST",
       headers:{
        "Content-Type":"application/json"
       },
       body:JSON.stringify(userInput)
     });
     if(res.ok){
       const contactData=await res.json();
       console.log(contactData);
    setUserInput({message:""});
    toast.success("Message sent successfully.");
     }
    }catch(error){
        alert("Message not sent!");
        console.log(error);
    }
}

    return(
        <>
         <div className="contact-container">
      <div className="contact-box">
        <h2>Contact Us</h2>
        <p>We would love to hear from you!</p>

        <form className="contact-form" onSubmit={handleSubmit} autoComplete="off">
          <input type="text" placeholder="Enter your name" value={userInput.username} name="username" onChange={handleInput} required />
          <input type="email" placeholder="Enter your email" value={userInput.email} name="email" onChange={handleInput} required />
          <textarea rows="5" placeholder="Write your message..." value={userInput.message} name="message" onChange={handleInput} required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
        </>
    )
}