import { createContext } from "react";
import React from "react";

export const AppContext =createContext()
const AppcontextProvider = (props)=>{


    const value ={

    }


    return(
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppcontextProvider