 import express from "express"
import {addtocart, getusercart, updatecart} from "../controllers/cartcontroller.js"
import userAuth from "../middleware/userauth.js";

 const cartRouter = express.Router()

 cartRouter.post("/add", userAuth,addtocart);
 cartRouter.post("/update",userAuth, updatecart);
 cartRouter.get("/get", userAuth,getusercart);

 export default cartRouter