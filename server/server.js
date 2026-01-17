import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import multer from "multer";
import cloudinary from "cloudinary";
import connectDb from "./config/db.js";
import connectcloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userroutes.js";
import productRouter from "./routes/productroute.js";
import cartRouter from "./routes/cartroute.js";
import orderRouter from "./routes/orderroute.js";

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Connect to database
connectDb();
connectcloudinary()

// Configure Cloudinary

// middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());
app.use(cors())

// Health check route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is working",
    timestamp: new Date().toISOString(),
  });
});


// user routes

app.use("/api/user",userRouter)

// product route
app.use("/api/product",productRouter)

// cart route

app.use("/api/cart",cartRouter)

// order route

app.use("/api/order",orderRouter)



// Server configuration
const port = process.env.PORT || 5000;

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
  
});

// Export app and upload for use in other files
