import { memo,useCallback, useState } from "react"

const Button=memo(({onclick,children})=>{
    console.log(`Rendering ${children}`);
    return(
        <>
        <button onClick={onclick}>{children}</button>
        </>
    )
})

export const UseCallback=()=>{
    const [count,setCount]=useState(0);

    const increment=useCallback(()=>{
        console.log("Inside Increment");
setCount((prev)=>prev+1);
    },[]);

      const decrement=useCallback(()=>{
setCount((prev)=>prev-1);
    },[]);

    return(
        <>
        <h1>Count:{count}</h1>
        <Button onclick={increment}>Increment</Button>
        <Button onclick={decrement}>Decrement</Button>
        </>
    )
}