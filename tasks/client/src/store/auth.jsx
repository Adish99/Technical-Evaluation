//Task 12 

import { useEffect } from "react";
import { createContext, useContext, useState } from "react";

export const AuthContext=createContext();


export const AuthProvider=({children})=>{
    const [token,setToken]=useState(localStorage.getItem("userToken"));
    const [isLoading,setIsLoading]=useState(true);
    const [userData,setUserData]=useState({});
    const authorizationToken=`Bearer ${token}`;

    const storeTokenInLs=(serverToken)=>{
     localStorage.setItem("userToken",serverToken);
     setToken(serverToken);
    }

    let isLoggedIn=!!token;
    console.log("isLoggedIn:",isLoggedIn);


    //Jwt Authentication token --Getting currently logged in user's data
const userAuthentication=async()=>{
    if(!token) return ;
    try{
        setIsLoading(true);
        const response=await fetch("http://localhost:3000/auth/users",{
            method:"GET",
            headers:{
                Authorization:authorizationToken
            }
        });
        if(response.ok){
            const data=await response.json();
            console.log("user data",data.userdata);
            setUserData(data.userdata);
            setIsLoading(false);
        }else{
            console.log("Failed to fetch users!");
            setIsLoading(false);
        }
    }catch(error){
        console.log("jwt authentication error:",error);
    }
}

    useEffect(()=>{
getServicesData();
userAuthentication();
    },[]);

return <AuthContext.Provider value={{isLoggedIn,storeTokenInLs,userLogout,userData,services,authorizationToken,isLoading}}>
    {children}
</AuthContext.Provider>
}

export const useAuth=()=>{
    const authContextValue=useContext(AuthContext);
    if(!authContextValue){
        throw new Error("oops!cannot get context value");
    }
    return authContextValue;
}