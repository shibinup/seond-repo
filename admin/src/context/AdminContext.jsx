import { meta } from "eslint-plugin-react-hooks";
import { useState } from "react";
import { createContext } from "react";
import React from "react";
import { Meta } from "react-router-dom";

export const AdminContext =createContext()
const AdminContextProvider = (props)=>{
    
    const[atoken,setAtoken] = useState(localStorage.getItem('aToken')?localStorage.getItem('aToken'):"")
    const backendUrl = import.meta.env.VITE_URL;
    


    
    const value ={
     atoken,setAtoken,backendUrl
    }


    return(

        <AdminContext.Provider value={value}>
            {props.children}
        </AdminContext.Provider>
        
    )
}

export default AdminContextProvider