import express from "express";
import { placingCodorder, placeorderrazorpay, verifyrazorpay, allorders, userorders, updateorderstatus } from "../controllers/ordercontroller.js";
import userAuth from "../middleware/userauth.js";
import adminAuth from "../middleware/adminAuth.js";

const orderRouter = express.Router();

// User routes
orderRouter.post("/place", userAuth, placingCodorder);
orderRouter.post("/razorpay", userAuth, placeorderrazorpay);
orderRouter.post("/verifyrazorpay", userAuth, verifyrazorpay);
orderRouter.get("/user", userAuth, userorders);

// Admin routes
orderRouter.get("/list", adminAuth, allorders);
orderRouter.post("/status", adminAuth, updateorderstatus);

export default orderRouter;
