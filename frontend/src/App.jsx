import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import Navbar from "./components/nav_bar";
import Login from "./pages/Login";
import MyAppointments from "./pages/MyAppointments";
import MyProfile from "./pages/MyProfile";
import Doctors from "./pages/Docters";
import Appointment from "./pages/Appointment.";
const App = ()=>{
  return(
    <div className="mx-4 sm:mx-[10%]">
      <Navbar/>
     <Routes>
      <Route path="/" element ={<Home/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/my-appointments" element={<MyAppointments/>}/>
      <Route path="/my-profile" element={<MyProfile/>}/>
      <Route path="/doctors" element={<Doctors/>}/>
      <Route path="/doctors/:Speciality" element={<Doctors/>}/>
      <Route path="/appointment/:docId" element={<Appointment/>}  />
  
      
    </Routes>
    </div>
  )
}
export default App