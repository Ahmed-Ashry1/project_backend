const User = require("../models/user");
const Post = require("../models/post");
const AppError = require("../utilts/AppError");

const createUser = async (req, res) => {
  const user = await User.create({ ...req.body });
  res.status(201).json({ message: "User created", user });
};

const getAllUsers = async (req, res) => {
  const users = await User.find();
  res.status(200).json({ users });
};

const getUserById = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new AppError("User not found", 404);
  res.status(200).json(user);
};

const updateUserPutMethod = async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!user) throw new AppError("User not found", 404);
  res.status(200).json({ message: "User updated", user });
};

const updateUserPatchMethod = async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!user) throw new AppError("User not found", 404);
  res.status(200).json({ message: "User updated", user });
};

const deleteUser = async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) throw new AppError("User not found", 404);
  await Post.deleteMany({ autherId: user._id });
  res.status(200).json({ message: "User deleted" });
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUserPutMethod,
  updateUserPatchMethod,
  deleteUser,
};
