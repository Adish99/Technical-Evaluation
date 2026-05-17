import { useEffect, useState } from "react";

export const DateTime=()=>{
     const [dateTime,setDateTime]=useState(null);

       useEffect(()=>{
const interval=setInterval(()=>{
   const myTime=new Date();
   const currTime=myTime.toLocaleTimeString();
   const currDate=myTime.toLocaleDateString();
   setDateTime(`${currDate} - ${currTime}`)
},1000);
return()=>clearInterval(interval);
    },[]);

    return  <h2 className="date-time">{dateTime}</h2>
}