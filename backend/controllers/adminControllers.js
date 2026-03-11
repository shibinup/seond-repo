import validator from "validator"
import bcrypt from "bcrypt"
import cloudinary from "cloudinary"
import { json } from "express"
import doctorModel from "../model/doctorModel.js"
import jwt from "jsonwebtoken"
//api for adding doctor
 
const addDoctor = async (req,res)=>{
    try {
      const {name,email,speciality,degree,experience,about,fees,address,password} = req.body
        const image = req.file;

        //console.log({name,email,speciality,degree,experience,about,fees,address})
      
        //checking
      

       if(!name || !email || !password || !speciality || !degree || !experience || !about || !fees || !address){
           return res.json({message:"missing details"})

      }
        
        if(!validator.isEmail(email)){
                return res.json({
                 message :"email problem"
                })
       }
        if(password.length < 8){
            return res.json({
                message : "pass problem"
            })
        }

        const salt = await bcrypt.genSalt(10)
        const hashed_password =await bcrypt.hash(password,salt)


        //image to cloudinary 
       const imageUpload = await cloudinary.v2.uploader.upload(image.path, {
      resource_type: "image"
    })
        const imageUrl = imageUpload.secure_url


        const doctorData = {
            name,email,speciality,degree,experience,about,fees,address:JSON.parse(address),password:hashed_password,image:imageUrl
        }
        const newDoctor = new doctorModel(doctorData)
        await newDoctor.save()
         return res.json({
            message:"succes"
        
        })

    } catch (error) {
        console.log("dear shibin th error is",error)
    }
}

const loginAdmin = async(req,res)=>{
    try {
        const {email,password} = req.body
        
        if(email === process.env.admin_email && password===process.env.admin_pass){
            const token = await jwt.sign(email+password,process.env.admin_secret_key)
            return res.json({
            message:" succes",
            token
        
        })
        }else{
             return res.json({
            message:" invalid credentals"
        
        })
        }
        

    } catch (error) {
        console.log(error)
        return res.json({
            message:" admin login failed"
        
        })
    }
}

export {addDoctor,loginAdmin}