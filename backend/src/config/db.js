import mongoose from "mongoose"
import {ENV} from "./env.js"


// console.log(`${ENV.MONGO_URI}`);

const  connectDB = async ()=> {
try {
    await mongoose.connect(ENV.MONGO_URI)
    
    console.log(`DB connected `);
    
} catch (error) {
    console.log("Error in DB connection");
    
}}

export default connectDB