import { useState } from "react"

export const ReactForm=()=>{
    const [cData,setCData]=useState({
        username:"",
        email:"",
        message:""
    });

    const handleChange=(e)=>{
        const {name,value}=e.target;
        setCData((prev)=>({
            ...prev,
            [name]:value
        }))
    }

const handleSubmit=(e)=>{
    e.preventDefault();
    console.log("User's data:",cData);
    setCData((prev)=>({
        ...prev,
        message:""
    }));
}

    return(
        <>
        <section>
            <form onSubmit={handleSubmit}>
                <label htmlFor="username">Username:</label>
                <input type="text" placeholder="Username" id="username" name="username" required autoComplete="off" value={cData.username} onChange={handleChange} /><br />
                <label htmlFor="email">Email:</label>
                <input type="email" placeholder="Email" id="email" name="email" required autoComplete="off" value={cData.email} onChange={handleChange} /><br />
                <label htmlFor="msg">Message:</label>
                <textarea name="message" id="msg" placeholder="Your feedback here..." rows={8} value={cData.message} onChange={handleChange}></textarea>
                <div>
                    <button type="submit">Submit</button>
                </div>
            </form>
        </section>
        </>
    )
}