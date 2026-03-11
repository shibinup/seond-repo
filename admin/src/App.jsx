import React, { useContext } from "react"
import Login from "./pages/Login"
import { AdminContext } from "./context/AdminContext"
import Navbar from "./components/navbar"
import Sidebar from "./components/sidebar"
import { Route, Routes } from "react-router-dom"
import Dasboard from "./pages/dashbord"
import Appointments from "./pages/appointment"
import AddDoctor from "./pages/addDoctor"
import DoctorList from "./pages/doctorList"




const App = ()=>{

  const {atoken} = useContext(AdminContext)
  
  return atoken? (
    <div>
      <Navbar/>
      <div className="flex items-start bg-blue-100">
        <Sidebar/>
        
          <Routes>
          <Route path="/" element={<Dasboard/>}/>
          <Route  path="/appointments" element={<Appointments/>}   />
          <Route path="/addDoctor" element={<AddDoctor/>}/>
          <Route path="/doctorList" element={<DoctorList/>}/>
        </Routes>
        
        
      </div>
    </div>  
  ):(
    <div>
        <Login/>
    </div>
  )
   
  
}
export default  App