import { useMemo, useState } from "react"
import  {MemoCounter}  from "./MemoCounter";

export const Count=()=>{
    const [count,setCount]=useState(0);

    

    const cachedVal=useMemo(()=>{
const myData={
        name:"Adish Karki",
        age:23
    };
    return myData;
    },[]);

    return(
        <>
        <h1>Increment Component</h1>
        <h2>Count:{count}</h2>
        <button onClick={()=>setCount((prev)=>prev+1)}>Increment</button>
        <MemoCounter myData={cachedVal}></MemoCounter>
        </>
    )
}
