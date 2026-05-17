import { useEffect, useState } from "react";
import "./todo.css";
import { TodoLists } from "./TodoLists";
import { DateTime } from "./DateTime";
import { TodoForm } from "./TodoForm";
import { GetTodoLocalStorage, SetTodoLocalStorage } from "./LocalStorage";

export const TodoApp=()=>{
    const [task,setTask]=useState(GetTodoLocalStorage());
  

    const handleSubmit=(inputVal)=>{
        const newTask={
            id:inputVal.content,
            content:inputVal.content,
            checked:false
        }
        const isDuplicate=task.some((currVal)=>currVal.content===newTask.content);
        if(isDuplicate)return;

        setTask((prev)=>([...prev,newTask]));
        console.log(task);
    }

    //Set Local Storage 
 SetTodoLocalStorage(task);
     
    //Delete functionality
const handleDelete=(id)=>{
    console.log(id);
    const filteredTask=task.filter((currTask)=>{
        return currTask.id!==id;
    });
    setTask(filteredTask);
}
const handleClearAll=()=>{
    setTask([]);
}
const handleCheck=(content)=>{
    const isCheckedBtn=task.map((currElem)=>{
        if(currElem.id===content){
            return {...currElem,checked:!currElem.checked}
        }
        else{
            return currElem;
        }
    })
    setTask(isCheckedBtn);
}

    return(
        <section>
<header className="header">
    <h1>Todo Application</h1>
   <DateTime/>
</header>
<TodoForm onFormSubmit={handleSubmit}/>
<section className="myUnOrdList">
    <ul>
        {
            task.map((currElem)=>{
              return <TodoLists key={currElem.id} currElem={currElem} handleDeleteButton={handleDelete} checked={currElem.checked} handleCheckedButton={handleCheck}/> 
            })
        }
    </ul>
</section>
        <button className="clear-btn" onClick={handleClearAll}>Clear All</button>
        </section>
    )
}
