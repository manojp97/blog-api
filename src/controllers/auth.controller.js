// controllers/auth.controller.js
import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// REGISTER
export const register = async (req, res) => {
  const { name, email, password } = req.body;

  // password hash
  const hash = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hash
  });

  res.json({ message: "User Registered", user });
};

// LOGIN
export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  // user check
  if (!user) return res.status(400).json({ msg: "User not found" });

  // password check
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ msg: "Wrong password" });

  // token generate
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.cookie("token", token).json({ message: "Login success" });
};