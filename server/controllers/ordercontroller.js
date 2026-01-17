import OrderModel from "../models/orderModel.js";
import UserModel from "../models/userModel.js";
import Razorpay from "razorpay";

// Place order using COD method
const placingCodorder = async (req, res) => {
  try {
    const { items, amount, address } = req.body;
    const userId = req.userId;

    // Create order
    const orderData = {
      userId,
      items,
      amount,
      address,
      paymentMethod: "COD",
      payment: false,
      date: Date.now(),
    };

    const newOrder = new OrderModel(orderData);
    await newOrder.save();

    // Clear user cart
    await UserModel.findByIdAndUpdate(userId, { cartData: {} });

    res.json({ success: true, message: "Order placed successfully" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Place order using Razorpay
const placeorderrazorpay = async (req, res) => {
  try {
    const { items, amount, address } = req.body;
    const userId = req.userId;

    // Create order data
    const orderData = {
      userId,
      items,
      amount,
      address,
      paymentMethod: "Razorpay",
      payment: false,
      date: Date.now(),
    };

    const newOrder = new OrderModel(orderData);
    await newOrder.save();

    // Create Razorpay instance
    const razorpayInstance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_SECRET_ID,
    });

    // Create Razorpay order
    const options = {
      amount: amount * 100,
      currency: process.env.CURRENCY || "INR",
      receipt: newOrder._id.toString(),
    };

   await  razorpayInstance.orders.create(options, (error, order) => {
      if (error) {
        return res.json({ success: false, message: error.message });
      }
      res.json({ 
        success: true, 
        order,
        keyId: process.env.RAZORPAY_KEY_ID
      });
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Verify Razorpay payment
const verifyrazorpay = async (req, res) => {
  try {
    const { razorpay_order_id } = req.body;
    const userId = req.userId;

    const razorpayInstance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_SECRET_ID,
    });

    // Fetch order from Razorpay
    const razorpayOrder = await razorpayInstance.orders.fetch(razorpay_order_id);

    if (razorpayOrder.status === "paid") {
      const order = await OrderModel.findById(razorpayOrder.receipt);
      
      if (!order) {
        return res.json({ success: false, message: "Order not found" });
      }

      if (order.userId.toString() !== userId) {
        return res.json({ success: false, message: "Unauthorized" });
      }

      if (order.payment) {
        return res.json({ success: false, message: "Payment already processed" });
      }

      await OrderModel.findByIdAndUpdate(order._id, { payment: true });
      await UserModel.findByIdAndUpdate(userId, { cartData: {} });

      res.json({ success: true, message: "Payment verified" });
    } else {
      res.json({ success: false, message: "Payment not completed" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};




// Get all orders for admin panel
const allorders = async (req, res) => {
  try {
    const orders = await OrderModel.find({}).sort({ date: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Get user orders for frontend
const userorders = async (req, res) => {
  try {
    const userId = req.userId;
    const orders = await OrderModel.find({ userId }).sort({ date: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Update order status from admin panel
const updateorderstatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    const updateData = { status };
    
    // If status is Delivered and payment method is COD, mark payment as true
    if (status === "Delivered") {
      const order = await OrderModel.findById(orderId);
      if (order && order.paymentMethod === "COD") {
        updateData.payment = true;
      }
    }

    await OrderModel.findByIdAndUpdate(orderId, updateData);

    res.json({ success: true, message: "Order status updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export { placingCodorder, placeorderrazorpay, verifyrazorpay, allorders, userorders, updateorderstatus };