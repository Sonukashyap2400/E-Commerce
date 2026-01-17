import jwt from "jsonwebtoken";

const adminAuth = async (req, res, next) => {
  try {
    // Get token from custom "token" header
    const {token} = req.headers;

    if (!token) {
      return res.json({
        success: false,
        message: "Not Authenticated - No token provided",
      });
    }

    // Verify token
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

    // Check if token matches admin credentials
    const adminCredentials =
      process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD;

    if (decodedToken !== adminCredentials) {
      return res.json({
        success: false,
        message: "Not Authorized - Admin access required",
      });
    }

    // Token is valid, proceed to next middleware
    next();
  } catch (error) {
    return res.json({
      success: false,
      message: error.message || "Authentication failed",
    });
  }
};

export default adminAuth;