import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
const Appointment = ()=>{
 
    const {docId} = useParams()
    const {doctors} = useContext(AppContext)
    const[doctor,setDoctor] = useState(null)
   const fetching= async() =>{
    const doctorInfo = await doctors.find(doc=>doc._id === docId)
    setDoctor(doctorInfo)
     }
     useEffect(()=>{
        fetching()
     },[docId,doctors])
     return doctor && (
        <div>
            {console.log(doctor)}
            <img src={doctor.image} alt="" />
            <p>About {doctor.about}</p>
            <p>Fees {doctor.fees}</p>
        </div>
     )
    
    
    
    

    }
    

export default Appointment