import React, { useContext } from "react"
import { AdminContext } from "../context/AdminContext"

const Navbar =()=>{

const {atoken,setAtoken} = useContext(AdminContext)

const Logout = ()=>{

    atoken && setAtoken("")
    atoken && localStorage.removeItem('aToken')

}


    return(
        <div className="flex justify-between p-4 bg-gray-300">
            <div>
                <h1>im the navbar</h1>
            </div>
            <div>
                <button className="bg-blue-300 hover:bg-blue-600" onClick={Logout}>Logout</button>
            </div>
        </div>
    )
}

export default Navbar