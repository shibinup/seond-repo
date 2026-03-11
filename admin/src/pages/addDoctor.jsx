import React from "react"

const AddDoctor = ()=>{


    return(
        <form action="">
                <p>add duuuuctor</p>
            <div>
                <img src="" alt="" />
                <label htmlFor="">image upload here</label>
            </div>
            <div>   
                <label htmlFor="">name</label>
                <input className="border-4 border-blue-300" type="text" required />
            </div>
            <div>   
                <label htmlFor="">email</label>
                <input className="border-4 border-blue-300" type="email" required />
            </div>  
            
            <div>   
                <label htmlFor="">password</label>
                <input className="border-4 border-blue-300" type="text" required />
            </div>
            <div>   
                <label htmlFor="">address</label>
                <input className="border-4 border-blue-300" type="text" required />
            </div>
             

            <div>   
                <label htmlFor="">speciality</label>
                <input className="border-4 border-blue-300" type="text" required />
            </div>
            <div>   
                <label htmlFor="">degree</label>
                <input className="border-4 border-blue-300" type="text" required />
            </div>
            <div>   
                <label htmlFor="">exprrr</label>
                <input className="border-4 border-blue-300" type="text" required />
            </div>
            <div>   
            <label htmlFor="">about</label>
                <input className="border-4 border-blue-300" type="text" required />
            </div>
             <div>   
                <label htmlFor="">fees</label>
                <input  className="border-4 border-blue-300"type="number" required />
            </div>
            
            
            
            
            


        </form>
    )
}

export default AddDoctor