import express from "express"
import {currentUsers} from "../controllers/user.controller.js"
import { isAuth } from "../middleware/IsAuth.js"

const userRouter = express.Router()


userRouter.get("/current",isAuth,currentUsers )


export default userRouter