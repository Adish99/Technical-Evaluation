import { useState } from "react";

export const TodoForm=({onTodoSubmit})=>{
    const [inputVal,setInputVal]=useState({});

    const handleInputValue=(value)=>{
        setInputVal({id:value,content:value,checked:false});
    }

    const handleSubmitForm=(event)=>{
        event.preventDefault();
onTodoSubmit(inputVal);
setInputVal({id:"",content:"",checked:false});
    }
    return(
        <section className="form">
        <form onSubmit={handleSubmitForm}>
            <div>
                <input type="text" className="form-input" autoComplete="off" value={inputVal.content} onChange={(e)=>handleInputValue(e.target.value)}/>
            </div>
            <div>
                <button className="form-button">Add task</button>
            </div>
        </form>
    </section>
    )
};