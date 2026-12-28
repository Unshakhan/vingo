import User from "../models/userSchema.js"

export const currentUsers  = async (req,res)=>{
    try {
        const userId = req.userId
        if(!userId){
           return res.status(400).json({message:"userId not found"})
        }
        const user = await User.findById(userId)
          if(!user){
           return res.status(400).json({message:"user not found"})
        }
        return res.status(200).json({user})

    } catch (error) {
         return res.status(500).json({message:`error in getting current users ${error.message}`})
    }
}