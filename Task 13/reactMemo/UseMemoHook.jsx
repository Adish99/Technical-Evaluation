import { useMemo, useState } from "react"

const ComplexCalculation=()=>{
    const sum=()=>{
    let calValue=0;
    for(let i=1;i<=1000000000;i++){
        calValue=calValue+i;
       
    }
     return calValue;
}
    const totalVal=useMemo(()=>sum(),[]);
    //const totalVal=sum();
   return(
    <>
    <p>ExpensiveVal:{totalVal}</p>
    </>
   )
}

export const CounterComp=()=>{
    const [count,setCount]=useState(0);
    return(
        <>
        <h1>useMemo Hook in React.JS</h1>
       <ComplexCalculation></ComplexCalculation>
        <h2>Coun:{count}</h2>
        <button onClick={()=>setCount((prev)=>prev+1)}>Increment</button>
        </>
    )
}