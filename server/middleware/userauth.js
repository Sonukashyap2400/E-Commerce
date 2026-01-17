import jwt from "jsonwebtoken";

const userAuth = async (req, res, next) => {
  try {
    // Get token from headers
    const { token } = req.headers;

    if (!token) {
      return res.json({ success: false, message: "Please login first" });
    }

    // Verify token and get user id
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;

    next();
  } catch (error) {
    console.log("Auth error:", error);
    return res.json({ success: false, message: error.message });
  }
};

export default userAuth;
