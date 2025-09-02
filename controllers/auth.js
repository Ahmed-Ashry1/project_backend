const jwt = require("jsonwebtoken");
const User = require("../models/user");
const AppError = require("../utilts/AppError");

const signToken = (id, role) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

const signup = async (req, res) => {
  const { name, email, password, bio } = req.body;
  const user = await User.create({ name, email, password, bio });

  const token = signToken(user._id, user.role);

  res.status(201).json({
    message: "User signed up successfully",
    token,
    user,
  });
};

const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) throw new AppError("Please provide email and password", 400);

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.correctPassword(password, user.password))) {
    throw new AppError("Incorrect email or password", 401);
  }

  const token = signToken(user._id, user.role);

  res.status(200).json({
    message: "Login successful",
    token,
    user,
  });
};

const createFirstAdmin = async (req, res) => {
  const existingAdmin = await User.findOne({ role: "admin" });
  if (existingAdmin) throw new AppError("Admin already exists", 400);

  const { name, email, password } = req.body;
  const admin = await User.create({ name, email, password, role: "admin" });

  const token = signToken(admin._id, admin.role);

  res.status(201).json({
    message: "Admin created successfully",
    token,
    admin,
  });
};

module.exports = { signup, login, createFirstAdmin };
