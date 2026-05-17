import { useEffect, useState } from "react";

export const TodoDateTime=()=>{
    const [datetime,setDatetime]=useState("");
    useEffect(()=>{
        const intervel=setInterval(()=>{
            const now=new Date();
            const formatedDate=now.toLocaleDateString();
            const fomatedTime=now.toLocaleTimeString();
            setDatetime(`${formatedDate}-${fomatedTime}`);
        },1000);
        return()=>{clearInterval(intervel)};
    },[]);

    return(
        <h3 className="date-time">{datetime}</h3>
    )
}