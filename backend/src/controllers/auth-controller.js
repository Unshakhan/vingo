import User from "../models/userSchema.js";
import generatetoken from "../config/token.js";
import bcrypt from "bcryptjs"
import { sendOtpMail } from "../config/mail.js";

export const signup = async (req,res)=>{
    //   console.log("BODY:", req.body);

const {fullname,email,password,mobile,role} = req.body;
try {
   if(!fullname || !email || !password || !mobile || !role){
   return res.status(400).json("all fields are required")
   }  
    if(password.length < 6){
       return res.status(400).json("password should be atleast 6 character")
    }
    if(mobile.length < 10){
       return res.status(400).json("mobile number should be atleast 10 digits")
    }
     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)){
return res.status(400).json("invalid email")
    }
     const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already exists" });
const hashpassword =await bcrypt.hash(password,10)
const newUser = new User({
    fullname,
    email,
     password : hashpassword,
    mobile,
    role
})
const savedUser = await newUser.save();
const token =generatetoken(savedUser._id)
res.cookie("token",token,{
     httpOnly: true,
    secure: process.env.NODE_ENV === "production", //means abhi ye false return krega bcz right now NODE_ENV = development
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000
})
return res.status(201).json({ message: "Signup successful",
    user: {
         fullname: savedUser.fullname,
        email: savedUser.email,
        mobile: savedUser.mobile,
        role: savedUser.role
    }})
} catch (error) {
   return res.status(500).json({message:`Sinup failed ${error.message}`})
}
}
export const login = async (req,res)=>{
const {email,password} = req.body;
try {
   if( !email || !password){
   return res.status(400).json("all fields are required")
   }  
    
   
     const existingUser = await User.findOne({ email });
    if (!existingUser) return res.status(400).json({ message: "user not found" });
const ispasswordCorrect =await bcrypt.compare(password,existingUser.password)
if(!ispasswordCorrect){
    return res.status(400).json({msg:"invalid password"})
}
const token =generatetoken(existingUser._id)
res.cookie("token",token,{
     httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000
})
return res.status(200).json({ message: "login successful",
    user: {
         fullname: existingUser.fullname,
        email: existingUser.email,
        mobile: existingUser.mobile,
        role: existingUser.role
    }})
} catch (error) {
   return res.status(500).json({message:`login failed ${error.message}`})
}
}
export const signout = (req,res)=>{
try {
    res.clearCookie("token")
   return res.status(200).json({message:"logout successful"})
} catch (error) {
       return res.status(500).json({message:`logout failed ${error.message}`})
}
}
export const sendOtp  = async (req,res) =>{
    try {
        const {email} = req.body
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"User does not exist."})
        }
        const otp = Math.floor(1000 + Math.random() * 9000).toString()
        user.resetOTP = otp //backend me store kraya
        user.OTPexpire = date.now + 5*60*1000 //expire om 5 min
        user.isOTPverify = false
        await user.save()
        await sendOtpMail(email,otp)
        return res.status(200).json({message : "otp sent successfully"})
    } catch (error) {
        return res.status(500).json(`send otp error ${error.message}`)
    }}
    export const verifyOtp = async (req,res) => {
        try {
            const {email,otp} = req.body
            const user = await User.findOne({email})
            if(!user || 
            user.resetOTP != otp || 
            user.OTPexpire< Date.now()){
                return res.status(400).json({message:"Invalid/expired otp"})
            }
            user.isOTPverify = true
            user.resetOTP = undefined //clear field from mongodb
            user.OTPexpire = undefined
            await user.save()
            return res.status(200).json({message : "otp verify successfully"})
        } catch (error) {
            return res.status(500).json(`verify otp error ${error}`)
        }
    }


export const resetPassword = async (req,res) => {
    try {
        const {email,newPassword}= req.body
        const user = await User.findOne({email})
        if(!user || !user.isOTPverify){
            return res.status(400).json({message:"otp vderification required"})
        }
        const hashedPassword = await bcrypt.hash(newPassword,10)
        user.password = hashedPassword
user.isOTPverify = false
await user.save()
return res.status(200).json({message:"password reset successfully"})
    } catch (error) {
         return res.status(500).json(`Reset password error ${error.message}`)
    }
}
export const googleAuth = async (req,res) =>{
    try {
        const {fullname,email,mobile,role} = req.body
        let user =await User.findOne({email})
if(!user){
    user =await User.create( {
fullname,email,mobile,role
        } )
}

const token =generatetoken(user._id)
res.cookie("token",token,{
     httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000
})
return res.status(201).json({
  message: "User registered successfully",
  user,
});
    } catch (error) {
    console.log("GoogleAuth error:", error);
    return res.status(500).json({
        message: "Google Auth Error",
        error: error.message
    });
}
}