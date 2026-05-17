import { useState } from "react";

export const TodoForm=({onFormSubmit})=>{
     const [inputVal,setInputVal]=useState({
        id:"",
        content:"",
        checked:false
     });

     const handleSubmit=(event)=>{
         event.preventDefault();
         if(!inputVal.content)return;
           onFormSubmit(inputVal);
       setInputVal({id:"",content:"",checked:false});
     }

    return(
        <>
        <form onSubmit={handleSubmit}>
    <input type="text" placeholder="Enter your Todo" value={inputVal.content} onChange={(event)=>setInputVal({...inputVal,content:event.target.value})} className="form-input" autoComplete="off"/>
<button className="form-button">Add Todo</button>
</form>
        </>
    )
}