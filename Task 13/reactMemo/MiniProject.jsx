import { memo, useCallback, useMemo, useState } from "react"

export const ParentComp=()=>{
    const [count,setCount]=useState(0);
    const [sum,setSum]=useState([1,2,3,4,5,6]);

    const countSum=useMemo(()=>{
        console.log("Calculating Sum....");
        const result=sum.reduce((acc,currVal)=>acc+currVal,0);
        return result;
    },[sum]);

    const callMeBack=useCallback(()=>{
        console.log("Button clicked but Why I am rendering ");
    },[]);
    
    return(
        <>
        <h1>Parent Component</h1>
        <h2>Count:{count}</h2>
        <button onClick={()=>setCount((prev)=>prev+1)}>Increment</button>
        <ChildCompo sum={countSum} handleClick={callMeBack}></ChildCompo>
        </>
    )
}
const ChildCompo=memo(({sum,handleClick})=>{
    console.log("Child Rendering");
    return(
        <>
   <h2>Sum:{sum}</h2>
   <button onClick={handleClick}>Click</button>
        </>
    )
})