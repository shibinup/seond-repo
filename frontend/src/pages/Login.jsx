import React, { useState } from "react";
const Login = ()=>{
  const[state,setState] = useState("signup")
  return(
    <div>
      <form action="">
        <div>
          <p>{state==="signup"?"Creating account":"Logining"}</p>
        </div>
       {state==="signup"&& <div><label htmlFor="">Fullname</label> <br />
          <input type="text" /></div>}
        <div>
          <label htmlFor="">Email</label> <br />
          <input type="email" />        
        </div>
        <div>
          <label htmlFor="">password</label> <br />
          <input type="password" />        
        </div>
        {state==="signup"?<button className="bg-primary-650">Creat acc</button>:<button className="bg-primary-650">logggin to this acc</button>}
      </form>
       {state==="signup"?<p>you can logins <span onClick={()=>setState("login")} className="text-primary">login</span> </p>:<p>can cretae new acc <span onClick={()=>setState("signup")} className="text-primary" >create new anther acc</span> </p>}
    </div>
  )
}
export default Login