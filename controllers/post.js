const Post = require("../models/post");
const User = require("../models/user");
const AppError = require("../utilts/AppError");

const createPost = async (req, res) => {
  const body = req.body;
  const user = await User.findById(body.autherId);
  if (!user) throw new AppError("User not found", 404);

   const post = await Post.create({
    ...req.body,
    image: req.file ? req.file.path : (req.images?.[0] || null),
  });
  res.status(201).json({ message: "Post created", post });
};
const getAllPosts = async (req, res) => {
  const posts = await Post.find().populate("autherId");
  res.status(200).json(posts);
};

const getPostById = async (req, res) => {
  const post = await Post.findById(req.params.postId).populate("autherId");
  if (!post) throw new AppError("Post not found", 404);
  res.status(200).json(post);
};

const updatePostPut = async (req, res) => {
  const post = await Post.findById(req.params.postId);
  if (!post) throw new AppError("Post not found", 404);

  Object.assign(post, req.body);
  await post.save();

  res.status(200).json({ message: "Post updated", post });
};

const updatePostPatch = async (req, res) => {
  const post = await Post.findById(req.params.postId);
  if (!post) throw new AppError("Post not found", 404);

  Object.assign(post, req.body);
  await post.save();

  res.status(200).json({ message: "Post updated", post });
};

const deletePost = async (req, res) => {
  const post = await Post.findById(req.params.postId);
  if (!post) throw new AppError("Post not found", 404);

  await post.deleteOne();
  res.status(200).json({ message: "Post deleted" });
};

module.exports = {
  createPost,
  getAllPosts,
  getPostById,
  updatePostPut,
  updatePostPatch,
  deletePost,
};
