import jwt from "jsonwebtoken"
import User from "../models/user.model.js"

export const getCurrentUser=async (req,res)=>{
    try {
        const token=req.cookies?.token
        if(!token){
            return res.json({user:null})
        }
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        const user=await User.findById(decoded.id)
        if(!user){
            return res.json({user:null})
        }
        return res.json(user)
    } catch (error) {
        return res.status(500).json({message:`get current user error ${error}`})
    }
}
