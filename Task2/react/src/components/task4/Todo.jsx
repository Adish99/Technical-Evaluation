import { useState } from "react";
import "./Todo.css";
import { TodoDateTime } from "./TodoDateTime";
import { TodoForm } from "./TodoForm";
import { TodoLists } from "./TodoLists";
import { GetTodoLocalStorage, SetTodoLocalStorage } from "./todoLocalStorgae";


export const Todo=()=>{
   const [task,setTask]=useState(GetTodoLocalStorage());

    const handleSubmitForm=(inputVal)=>{
        const {id,content,checked}=inputVal;
        //Check if the input value is empty or not!
        if(!content) return;
        //Check if the Todo list already exists or not !
       // if(task.includes(inputVal)){
       //     return
     //   };
     const ifTodoContentMatched=task.find((currTask)=>currTask.content==content);
     if(ifTodoContentMatched) return;
        setTask((prevTask)=>[...prevTask,{id,content,checked}]);
    };

    // add data to the local storage
    SetTodoLocalStorage(task);

    //handle deleteTask
    const handleDelelteButtonTodo=(value)=>{
        const updatedTask=task.filter((currTask)=> currTask.content!==value);
        setTask(updatedTask);
    }
const handleClearAll=()=>{
    setTask([]);
}

//Todo handleChecked function
const handleCheckedTodo=(content)=>{
const updateTask=task.map((currTask)=>{
    if(currTask.content===content){
        return {...currTask,checked:!currTask.checked};
    }
    else{
        return currTask;
    }
   
})
setTask(updateTask);
}
    return(
        <>
        <section className="todo-container">
            <header>
                <h1 className="header">Todo lists</h1>
                <TodoDateTime></TodoDateTime>
            </header>
           <TodoForm onTodoSubmit={handleSubmitForm}></TodoForm>
            <section className="myUnOrdList">
<ul>
    {
        task.map((currTask)=>{
            return(
              <TodoLists key={currTask.id} data={currTask.content} checked={currTask.checked} onDeleteProps={handleDelelteButtonTodo} onhandleCheckedTodo={handleCheckedTodo}></TodoLists>  
            )
        })
    }
</ul>
            </section>
            <section>
                <button className="clear-btn" onClick={handleClearAll}>Clear all</button>
            </section>
        </section>
        </>
    )
}