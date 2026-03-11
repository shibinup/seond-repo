import React, { useContext, useEffect, useState } from "react";
import { doctors } from "../assets/assets";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
const Doctors = ()=>{
  const {Speciality} = useParams()
  const {doctors} = useContext(AppContext)
  const [Filter,setFilter] = useState([])
  const applyFilter =()=>{
    if(Speciality){
       const filtered = doctors.filter(
      doc => doc.speciality === Speciality
    )
    setFilter(filtered)
    }else{
      setFilter(doctors)
    }
  }
  const navigate = useNavigate() 
  useEffect(()=>{
    applyFilter()
  },[doctors,Speciality])
  return(
    <div>
     <p>Brows through the local specialist</p>
     <div>
        <p onClick={()=> navigate(`/doctors/${"General physician"}`)}>General Physician</p>
        <p onClick={()=> navigate(`/doctors/${"Gynecologist"}`)}>Gynacologist</p>
        <p onClick={() => navigate(`/doctors/${Speciality}`)}>Dermatologist</p>
        <p onClick={() => navigate(`/doctors/${Speciality}`)}>Pediatricians</p>
        <p onClick={() => navigate(`/doctors/${Speciality}`)}>Neurologist</p>
        <p onClick={() => navigate(`/doctors/${Speciality}`)}>Gastreonologist</p>
     </div>
     <div>
       {Filter.map((item,index)=>(
        
      <div key={index}>
         
        <img src={item.image}/>
        <p>available</p>
        <p>{item.name}</p>
        <p>{item.speciality}</p>
        <p  onClick={() => navigate(`/appointment/${item._id}`)}>Book you slot</p>
        {console.log(item._id)}
      </div>
       ))}
     </div>
    </div>
  )
}
export default Doctors