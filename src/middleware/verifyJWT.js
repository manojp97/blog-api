// middleware/verifyJWT.js
import jwt from "jsonwebtoken";

const verifyJWT = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) return res.status(401).json({ msg: "No token" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // user id store
    next();
  } catch {
    res.status(401).json({ msg: "Invalid token" });
  }
};

export default verifyJWT;