import { memo, useRef, useState } from "react"

export const MemoMagic=()=>{
    const [count,setCount]=useState(0);
    const handleIncrement=()=>{
        setCount((prev)=>prev+1)
    }
    return(
        <>
        <h2>Count:{count}</h2>
        <button onClick={handleIncrement}>Increment</button>
        <Child name="Adishaa"></Child>
        </>
    )
};
const Child=memo(({name})=>{
    const renderCount=useRef(0);
    console.log("Child and I donot want unnecessary rerendering");
    return(
        <>
        <h2>I am Child and this is my {renderCount.current++}</h2>
        <p>Hello my name is {name}</p>
        </>
    )
});