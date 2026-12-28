import express from "express"
import {ENV} from "./config/env.js"
import connectDB from "./config/db.js"
import cookieParser from "cookie-parser"
import authroute from "./routes/auth.route.js"
import cors from "cors"
import userRouter from "./routes/user.routes.js"
import shopRouter from "./routes/shop.routes.js"
import itemRouter from "./routes/item.routes.js"


const app = express()
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use(express.json())
app.use(cookieParser())
app.use("/api/auth",authroute)
app.use("/api/user",userRouter)
app.use("/api/shop",shopRouter)
app.use("/api/item",itemRouter)



app.listen(ENV.PORT,()=>{
    connectDB()
console.log("server is running on " + ENV.PORT);
})