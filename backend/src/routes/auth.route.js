import express from "express"
import { signup ,login,signout,googleAuth,sendOtp,verifyOtp,resetPassword} from "../controllers/auth-controller.js"

const authroute = express.Router()

authroute.post("/signup",signup)
authroute.post("/login",login)
authroute.get("/signout",signout)
authroute.post("/send-otp",sendOtp)
authroute.post("/verify-otp",verifyOtp)
authroute.post("/reset-password",resetPassword)
authroute.post("/google-auth",googleAuth)

export default authroute