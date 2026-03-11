import React from "react";
import { specialityData } from "../assets/assets";
import { Link } from "react-router-dom";
const SpecaiityMenu = ()=>{
  return(
    <div className="flex flex-col items-center gap-4 py-16 text-grey-800"> 
        <h1>Find by speciality</h1>
        <p>vlaaah blaaah b;aaaahhh</p>
        <div className="flex sm:justify-center gap-4 pt-5 w-full overflow-scroll">
  {specialityData.map((item, index) => (
    <Link key={index} to={`/doctors/${item.speciality}`}> 
      <img src={item.image} alt={item.speciality} />
      <p>{item.speciality}</p>
    </Link>
  ))}
</div>

    </div>
    
  )
}
export default SpecaiityMenu