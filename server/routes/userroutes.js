
import express from "express"
import {adminlogin, loginuser, registeruser} from "../controllers/usercontroller.js";

const userRouter = express.Router();

userRouter.post("/register", registeruser)
userRouter.post("/login", loginuser)
userRouter.post("/adminlogin", adminlogin)

export default userRouter