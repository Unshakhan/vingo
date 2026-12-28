import JWT from "jsonwebtoken"
import {ENV} from "./env.js"

const generatetoken = (userId)=>{
try {
     const token = JWT.sign({userId},ENV.JWT_SECRET,{expiresIn:"7d"})
     console.log(userId,ENV.JWT_SECRET)
return token
} catch (error) {
    console.log(`error in generating token ${error}` );
} 
}
export default generatetoken