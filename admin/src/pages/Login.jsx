import React from "react"
import { useContext } from "react"
import { useState } from "react"
import { useEffect } from "react"
import { AdminContext } from "../context/AdminContext"
import axios from "axios"
const Login = ()=>{
    const[state,setState] = useState('Admin')
    const[email,setEmail] = useState('')
    const[password,setPassword] = useState('')
    const {setAtoken,backendUrl} = useContext(AdminContext)
    const submitHandler=async (event)=>{
            event.preventDefault()
            try {
                if(state==="Admin"){
                    const {data} = await axios.post(backendUrl+'/api/admin/login',{email,password})
                    console.log("data passed")
                     console.log("data is ",data)
                    
                    if(data.token){
                        localStorage.setItem('aToken',data.token)
                        setAtoken(data.token)
                    
                    }
                }
                
            } catch (error) {
                console.log("dear shibu the error is ",error)
            }
            
    }
    return (
        <form onSubmit={submitHandler} action="">
            <div>
                <p> <span>{state}</span> Login</p>
            </div> <br />
            <div>
                <label htmlFor="">Email</label>
                <input onChange={(e)=>setEmail(e.target.value)} value={email} className="border border-gray-300" type="text" required />
            </div><br />
            <div>
                 <label htmlFor="">password</label>
                <input  onChange={(e)=>setPassword(e.target.value)} value={password}  className="border border-gray-300" type="number" required />
            </div> <br />
            <div className="pl-3 pt-3">
                <button className="text-red-600 bg-blue-400 ">Login</button>
                <br />
                {state==='Admin'?<p>for doctor login <span className="bg-blue-200" onClick={()=>setState('Doctor')}>click me</span></p>:<p>for admin login<span  className="bg-blue-200" onClick={()=>setState('Admin')}> click me</span></p>}
            </div>
        </form>
    )
}

export default Login