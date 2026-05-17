import { useState } from "react"
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../store/auth";
import { toast } from "react-toastify";

export const Signup=()=>{
    const [userInput,setUserInput]=useState({
        username:"",
        email:"",
        phone:"",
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

    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
const response=await fetch("http://localhost:3000/auth/register",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(userInput),
        });
         const res_data=await response.json();
            console.log("response from server",res_data);

        if(response.ok){
            storeTokenInLs(res_data.token);
 setUserInput({username:"",email:"",phone:"", password:"" });
 navigate("/login");
        }
        else{
            toast.error(res_data.message?res_data.message:res_data.extraDetails);
        }
        console.log(response);
        }catch(error){
            console.log("Registration Error!",error);
        }
    }
        
    return(
       <section>
        <main>
            <div className="section-registration">
            <div className="container grid grid-two-cols">
                <div className="registration-image">
                    <img src="../images/girl.png" alt="hero-img" width="500" height="500" />
                </div>
                <div className="registration-form">
                    <h1>Registration-Form</h1>
                    <br />
                    <form onSubmit={handleSubmit} autoComplete="off">
                        <div>
                            <label htmlFor="username">username:</label>
                            <input type="text" placeholder="Username" name="username" id="username" value={userInput.username} onChange={handleInput}  required autoComplete="off"/>
                        </div>

                        <div>
                            <label htmlFor="email">email:</label>
                            <input type="text" placeholder="Insert your Email" name="email" id="email" value={userInput.email}  onChange={handleInput}   required autoComplete="off"/>
                        </div>

                        <div>
                            <label htmlFor="phone">phone:</label>
                            <input type="text" placeholder="Phone-Number" name="phone" id="phone" value={userInput.phone} onChange={handleInput}   required autoComplete="off"/>
                        </div>

                        <div>
                            <label htmlFor="password">password:</label>
                            <input type="password" placeholder="Insert your Password" name="password" id="password" value={userInput.password} onChange={handleInput}   required autoComplete="off"/>
                        </div>
                        <br />
                        <button type="submit" className="btn">Register Now</button>
                        <button ><NavLink  to="/login">Already have an Account? Sign-In</NavLink></button>
                    </form>
                </div>
            </div>
            </div>
        </main>
       </section>
    )
}