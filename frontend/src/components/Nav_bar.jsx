import React, { use, useState } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from "react-router-dom";
const Navbar = ()=>{
    const navigate = useNavigate()
    const[token,setToken] = useState(true)
  return(
    <div className="flex items-center justify-between text-sm py-4 mb-5 border-b border-b-grey-400"> 
        <img src={assets.logo} alt="" />
        <ul className="hidden md:flex items-start gap-5 font-medium">
            <NavLink>
                <li >Home</li>
                 <hr/>
            </NavLink>
            <NavLink to={"/doctors"}>
                <li >All Doctors</li>
                 <hr/>
            </NavLink>
            <NavLink>
                <li>About</li>
                 <hr/>
            </NavLink>
            <NavLink>
                <li>Contact</li>
                 <hr/>
            </NavLink>
        </ul>
        <div>
            {token ? (<div className="flex items-center gap-2 cursor-pointer group relative">  
                <img src={assets.profile_pic} className="w-8 rounded-full"/>
                 <img src={assets.dropdown_icon} className="w-2.5"/>
                 <div className="absolute top-0 right-0 pt-14 text-base font-medium text-grey-600 z-20 hidden group-hover:block">
                    <div className="min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4">
                        <p onClick={()=>navigate("/my-profile")} className="hover:text-black cursor-pointer">My profile</p>
                        <p onClick={()=>navigate("/my-appointments")}className="hover:text-black cursor-pointer">My appointments</p>
                        <p  onClick={()=>setToken(false)}  className="hover:text-black cursor-pointer">Logout</p>
                    </div>
                 </div>
            </div>):(<button onClick={()=>navigate("/login")}>Create account</button>)}
            
        </div>
    </div>
  )
}
export default Navbar