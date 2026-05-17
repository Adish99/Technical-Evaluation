import { useState } from "react"
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../store/auth";
import {toast} from "react-toastify";

const url="http://localhost:3000/auth/login";

export const Login=()=>{
    const [userInput,setUserInput]=useState({
        email:"",
        password:""
    });

    const navigate=useNavigate();
    const {storeTokenInLs}=useAuth();

    const handleInput=(e)=>{
        const {name,value}=e.target;
        setUserInput({
            ...userInput,
            [name]:value
        });
    }

    const handleSubmit=async (e)=>{
        e.preventDefault();
        try{
 const response=await fetch(url,{
    method:"POST",
    headers:{
        "Content-Type":"application/json"
    },
    body:JSON.stringify(userInput)
 });
  const res_data=await response.json();
  console.log(res_data);
 if(response.ok){
  toast.success("Login Successfully");
     //Users Token storing in LocalStorage
     //localStorage.setItem("mernToken",res_data.token);
     storeTokenInLs(res_data.token);
    setUserInput({email:"",password:""});
    navigate("/");
 }
 else{
    toast.error(res_data.message?res_data.message:res_data.extraDetails);
    console.log("Wrong Login Credentails");
 }
        }catch(error){
            console.log("Login form",error);
        }
    };

    return (
        <section className="section-registration">
            <div className="container grid grid-two-cols">
                <div className="registration-image">
                    <img src="../images/login.png" alt="login-boy" width="500" height="500" />
                </div>
                <div className="registration-form">
                    <h1>Login Form</h1>
                    <br />
                    <form autoComplete="off" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email">Email:</label>
                            <input type="text" placeholder="Insert your Email" id="email" name="email" value={userInput.email} onChange={handleInput} required autoComplete="off" />
                        </div>

                        <div>
                            <label htmlFor="password">Password:</label>
                            <input type="password" placeholder="Insert your Password" id="password" name="password" value={userInput.password} onChange={handleInput} required autoComplete="off" />
                        </div>

                        <br />
                        <button type="submit" className=" btn">Login</button>
                        <button><NavLink to="/signup">Don't have an Account? SignUp</NavLink></button>

                    </form>
                </div>
            </div>

        </section>
    )
}