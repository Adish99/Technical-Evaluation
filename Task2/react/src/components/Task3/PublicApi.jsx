import { useEffect, useState } from "react"
import "./api.css";

export const PublicApi=()=>{
    const [apiData,setApiData]=useState([]);

    const getPublicApi=async()=>{
        try{
            const res=await fetch("https://jsonplaceholder.typicode.com/posts");
            const data=await res.json();
            console.log(data);
            setApiData(data);
        }catch(error){
            console.log(error);
        }
    }

    useEffect(()=>{
        getPublicApi();
    })
    return(
        <>
        <section>
            <ul>
                {
                    apiData.map((currElem,index)=>{
                        const {title,body,id}=currElem;
                        return(
                           <li key={id}>
                            <p>Title:{title}</p>
                            <p>Body:{body}</p>
                           </li>
                        )
                    })
                }
            </ul>
        </section>
        </>
    )
}