import React, { useContext } from "react"
import { AdminContext } from "../context/AdminContext"
import { NavLink } from "react-router-dom"


const Sidebar =()=>{
  const {aToken} =useContext(AdminContext)
return(
    <div>
        <ul>
       
    <NavLink to={"/"}> 
            <h1>Dashbord</h1>
    </NavLink>
    <NavLink to={"/appointments"}>
            <h1>appointments</h1>
    </NavLink>
    <NavLink to={"/addDoctor"}>
            <h1>Add-doctor</h1>
    </NavLink>
    <NavLink to={"/doctorList"}> 
            <h1>Doctor list</h1>
    </NavLink>



        </ul> 
    </div>
)

}
export default Sidebar