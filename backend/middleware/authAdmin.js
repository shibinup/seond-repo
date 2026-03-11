import jwt from "jsonwebtoken"

const authAdmin = async(req,res,next)=>{
    try {
        const {atoken} = req.headers
        if(!atoken){
            return res.json({
                message: "user not authorised"
            })
        }
        const token_decode = jwt.verify(atoken,process.env.admin_secret_key)
        if (token_decode!==process.env.admin_email + process.env.admin_pass){
             return res.json({
                message: "user not authorised2"
            })
        }
        next()
        
        
    } catch (error) {
        console.log("shibin here ur eror",error)
    }
}

export default authAdmin