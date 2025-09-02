const express = require("express");
const router = express.Router();
const {
  createPost,
  getAllPosts,
  getPostById,
  updatePostPut,
  updatePostPatch,
  deletePost,
} = require("../controllers/post");

const validate = require("../middlewares/validate");
const { createPostSchema, updatePostSchema } = require("../utilts/validation/postValidation");
const { uploadCDN } = require("../middlewares/multer-upload");
const uploadImageKit = require("../middlewares/uploadImageKit");
const { protect, restrictTo } = require("../middlewares/auth");

router.post("/", protect, uploadCDN.single("images"), uploadImageKit(false), validate(createPostSchema), createPost);
router.get("/", getAllPosts);
router.get("/:postId", getPostById);
router.put("/:postId", protect, uploadCDN.single("images"), uploadImageKit(false), validate(updatePostSchema), updatePostPut);
router.patch("/:postId", protect, uploadCDN.single("images"), uploadImageKit(false), validate(updatePostSchema), updatePostPatch);
router.delete("/:postId", protect, restrictTo("admin"), deletePost);

module.exports = router;
