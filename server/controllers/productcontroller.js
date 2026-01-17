import ProductModel from "../models/productModel.js";
import { v2 as cloudinary } from "cloudinary";

// function for add product
const addproduct = async (req, res) => {
  try {
    // Get data from request body
    const { name, description, price, category, subCategory, sizes, bestseller } = req.body;

    // Step 1: Upload images to Cloudinary
    const images = [];
    
    // If multiple files uploaded (req.files can be array or object)
    if (req.files) {
      // If req.files is an array
      if (Array.isArray(req.files)) {
        for (const file of req.files) {
          const result = await cloudinary.uploader.upload(file.path);
          images.push(result.secure_url);
        }
      }
      // If req.files is an object (multer fields)
      else {
        for (const key in req.files) {
          const fileArray = Array.isArray(req.files[key]) ? req.files[key] : [req.files[key]];
          for (const file of fileArray) {
            const result = await cloudinary.uploader.upload(file.path);
            images.push(result.secure_url);
          }
        }
      }
    }
    // If single file uploaded
    else if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path);
      images.push(result.secure_url);
    }

    // Step 2: Convert sizes to array (if it's a string, split it)
    let sizesArray = [];
    if (Array.isArray(sizes)) {
      sizesArray = sizes;
    } else if (typeof sizes === "string") {
      try {
        // Try to parse as JSON first
        sizesArray = JSON.parse(sizes);
      } catch {
        // If not JSON, split by comma
        sizesArray = sizes.split(",").map((s) => s.trim());
      }
    }

    

    // Step 4: Create new product
    const newProduct = new ProductModel({
      name,
      description,
      price :Number(price),
      image: images,
      category,
      subCategory,
      sizes: sizesArray,
      bestseller: bestseller === "true"?true:false,
      date: Date.now(),
    });

    // Step 5: Save to database
     await newProduct.save();

    // Step 6: Send success response
    res.json({
      success: true,
      message: "Product added successfully",
      
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};




// list product
const listproduct = async (req, res) => {
  try {
    const products = await ProductModel.find().sort({ date: -1 });
    return res.json({ success: true, products });
  } catch (error) {
    console.error("Error listing products:", error);
    return res.json({ success: false, message: error.message });
  }
};





// remove product
const removeproduct = async (req, res) => {
  try {
    const { id } = req.body;
    if (!id) {
      return res.json({ success: false, message: "Product id is required" });
    }

    const deleted = await ProductModel.findByIdAndDelete(id);
    if (!deleted) {
      return res.json({ success: false, message: "Product not found" });
    }

    return res.json({
      success: true,
      message: "Product removed successfully",
    });
  } catch (error) {
    console.error("Error removing product:", error);
    return res.json({ success: false, message: error.message });
  }
};




// single product info
const singleproduct = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.json({ success: false, message: "Product id is required" });
    }

    const product = await ProductModel.findById(id);
    if (!product) {
      return res.json({ success: false, message: "Product not found" });
    }

    return res.json({ success: true, product });
  } catch (error) {
    console.error("Error fetching product:", error);
    return res.json({ success: false, message: error.message });
  }
};

export { addproduct, removeproduct, singleproduct, listproduct };