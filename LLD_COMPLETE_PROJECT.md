# 🏗️ Low-Level Design (LLD) - E-Commerce Full Stack Application

## 📚 Table of Contents
1. [Project Overview](#project-overview)
2. [Architecture Overview](#architecture-overview)
3. [Server (Backend) Design](#server-backend-design)
4. [Client (Frontend) Design](#client-frontend-design)
5. [Admin Panel Design](#admin-panel-design)
6. [Redux State Management Deep Dive](#redux-state-management-deep-dive)
7. [How to Think Redux for Any Project](#how-to-think-redux-for-any-project)

---

## 1. Project Overview

### Tech Stack
- **Frontend (Client)**: React + Vite + Tailwind CSS + Redux Toolkit
- **Admin Panel**: React + Vite + Tailwind CSS + Redux Toolkit
- **Backend (Server)**: Node.js + Express.js + MongoDB
- **Payment**: Razorpay
- **File Upload**: Cloudinary
- **Authentication**: JWT

### Project Structure
```
E-Commerce/
├── client/          # Customer-facing website
├── Admin/           # Admin dashboard
└── server/          # Backend API
```

---

## 2. Architecture Overview

### High-Level Architecture
```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│                 │         │                 │         │                 │
│  Client (User)  │◄───────►│  Server (API)   │◄───────►│    Database     │
│                 │         │                 │         │   (MongoDB)     │
└─────────────────┘         └─────────────────┘         └─────────────────┘
                                    ▲
                                    │
                                    ▼
┌─────────────────┐         ┌─────────────────┐
│                 │         │                 │
│  Admin Panel    │◄───────►│   Cloudinary    │
│                 │         │  (File Storage) │
└─────────────────┘         └─────────────────┘
                                    ▲
                                    │
                                    ▼
                            ┌─────────────────┐
                            │                 │
                            │    Razorpay     │
                            │   (Payment)     │
                            └─────────────────┘
```

### Request Flow
```
User Action → Redux Action → API Call → Server → Database → Response → Redux State → UI Update
```

---

## 3. Server (Backend) Design

### 3.1 Folder Structure
```
server/
├── config/
│   ├── cloudinary.js       # Cloudinary configuration
│   └── db.js               # MongoDB connection
├── controllers/
│   ├── usercontroller.js   # User auth & profile
│   ├── productcontroller.js # Product CRUD
│   ├── cartcontroller.js   # Cart operations
│   └── ordercontroller.js  # Order & payment
├── middleware/
│   ├── adminAuth.js        # Admin authentication
│   ├── userauth.js         # User authentication
│   └── multer.js           # File upload handling
├── models/
│   ├── userModel.js        # User schema
│   ├── productModel.js     # Product schema
│   └── orderModel.js       # Order schema
├── routes/
│   ├── userroutes.js       # User routes
│   ├── productroute.js     # Product routes
│   ├── cartroute.js        # Cart routes
│   └── orderroute.js       # Order routes
├── .env                    # Environment variables
└── server.js               # Entry point
```

### 3.2 Database Schema Design

#### User Schema
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique, indexed),
  password: String (hashed),
  cartData: {
    [productId]: {
      [size]: quantity
    }
  },
  createdAt: Date
}
```

**Why this design?**
- Email indexed for fast login queries
- Password hashed for security
- cartData nested for flexible size/quantity tracking
- Embedded cart for faster access (no joins)

#### Product Schema
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  image: [String],        // Array of image URLs
  category: String,       // Men, Women, Kids
  subCategory: String,    // Topwear, Bottomwear, Winterwear
  sizes: [String],        // S, M, L, XL, XXL
  bestseller: Boolean,
  date: Date
}
```

**Why this design?**
- Multiple images for product gallery
- Category/subCategory for filtering
- Sizes array for flexibility
- Bestseller flag for quick queries
- Date for sorting (latest products)

#### Order Schema
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  items: [{
    _id: String,
    name: String,
    price: Number,
    image: String,
    size: String,
    quantity: Number
  }],
  amount: Number,
  address: {
    firstname: String,
    lastname: String,
    email: String,
    phonenumber: String,
    state: String,
    city: String,
    pincode: String
  },
  status: String,         // Order Placed, Processing, Shipped, Delivered
  paymentMethod: String,  // COD, Razorpay
  payment: Boolean,       // Payment completed or not
  date: Date
}
```

**Why this design?**
- Denormalized items (copy product data) - order history preserved even if product deleted
- Embedded address - no need for separate address table
- Status enum for order tracking
- Payment boolean for payment verification

### 3.3 API Endpoints Design

#### Authentication APIs
```
POST /api/user/register
POST /api/user/login
POST /api/user/adminlogin
```

#### Product APIs
```
POST   /api/product/add        # Admin only
GET    /api/product/list       # Public
POST   /api/product/remove     # Admin only
GET    /api/product/single     # Public
```

#### Cart APIs
```
POST   /api/cart/add           # User only
POST   /api/cart/update        # User only
GET    /api/cart/get           # User only
```

#### Order APIs
```
POST   /api/order/place        # COD order
POST   /api/order/razorpay     # Razorpay order
POST   /api/order/verifyrazorpay # Verify payment
GET    /api/order/user         # User orders
GET    /api/order/list         # Admin - all orders
POST   /api/order/status       # Admin - update status
```

### 3.4 Middleware Design

#### Authentication Middleware
```javascript
// userauth.js
const userauth = async (req, res, next) => {
  const { token } = req.headers;
  
  if (!token) {
    return res.json({ success: false, message: 'Not Authorized' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (error) {
    res.json({ success: false, message: 'Invalid Token' });
  }
}
```

**Why this design?**
- Token in headers (standard practice)
- JWT verification for security
- userId attached to request for controllers
- Error handling for invalid tokens

#### Admin Authentication
```javascript
// adminAuth.js
const adminAuth = async (req, res, next) => {
  const { email, password } = req.body;
  
  if (email === process.env.ADMIN_EMAIL && 
      password === process.env.ADMIN_PASSWORD) {
    next();
  } else {
    res.json({ success: false, message: 'Invalid Credentials' });
  }
}
```

**Why this design?**
- Simple admin check (no database)
- Environment variables for security
- Suitable for single admin

### 3.5 Controller Design Pattern

**Standard Controller Pattern:**
```javascript
const controllerFunction = async (req, res) => {
  try {
    // 1. Extract data from request
    const { param1, param2 } = req.body;
    const userId = req.userId; // From middleware
    
    // 2. Validate data
    if (!param1 || !param2) {
      return res.json({ success: false, message: 'Missing data' });
    }
    
    // 3. Business logic
    const result = await Model.operation();
    
    // 4. Return response
    res.json({ success: true, data: result });
    
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
}
```

**Why this pattern?**
- Try-catch for error handling
- Consistent response format
- Validation before processing
- Clear separation of concerns

---

## 4. Client (Frontend) Design

### 4.1 Folder Structure
```
client/src/
├── assets/              # Images, icons
├── components/          # Reusable components
│   ├── Navbar.jsx
│   ├── SearchBar.jsx
│   ├── Productitem.jsx
│   ├── Carttotal.jsx
│   └── ...
├── pages/              # Route pages
│   ├── Home.jsx
│   ├── Collection.jsx
│   ├── Product.jsx
│   ├── Cart.jsx
│   ├── Login.jsx
│   ├── Placeorder.jsx
│   ├── Order.jsx
│   └── Verify.jsx
├── redux/              # State management
│   ├── store.js
│   ├── slices/
│   │   ├── authSlice.js
│   │   ├── cartSlice.js
│   │   ├── productSlice.js
│   │   └── uiSlice.js
│   └── middleware/
│       └── cartSyncMiddleware.js
├── App.jsx             # Main app component
└── main.jsx            # Entry point
```

### 4.2 Component Design Principles

#### 1. Single Responsibility
Each component does ONE thing:
- `Navbar` - Navigation only
- `Productitem` - Display single product
- `SearchBar` - Search functionality only

#### 2. Composition over Inheritance
```javascript
// Good: Composition
<Carttotal 
  subtotal={subtotal}
  deliveryFee={30}
  total={total}
  buttonLabel="Checkout"
  onButtonClick={handleCheckout}
/>

// Components are composed, not inherited
```

#### 3. Props Down, Events Up
```javascript
// Parent
<Productitem 
  id={product._id}
  name={product.name}
  price={product.price}
  onAddToCart={handleAddToCart}  // Event up
/>

// Child receives props, emits events
```

### 4.3 Page Component Design

#### Home Page Structure
```
Home
├── Hero (Banner)
├── Latest (Latest 8 products)
├── Bestseller (Bestseller products)
└── Ourpolicy (Delivery, Return policy)
```

#### Collection Page Structure
```
Collection
├── SearchBar
├── Filters Sidebar
│   ├── Category Filter
│   ├── Type Filter
│   └── Price Sort
└── Product Grid
```

#### Product Page Structure
```
Product
├── Image Gallery
│   ├── Thumbnails
│   └── Main Image
├── Product Info
│   ├── Title & Category
│   ├── Price
│   ├── Description
│   ├── Size Selector
│   └── Add to Cart Button
└── Related Products
```

#### Cart Page Structure
```
Cart
├── Cart Items List
│   └── Each Item
│       ├── Image
│       ├── Details
│       ├── Quantity Controls
│       └── Remove Button
└── Cart Total
    ├── Subtotal
    ├── Delivery Fee
    ├── Total
    └── Checkout Button
```

---

*Continued in next part...*
