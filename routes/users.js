const express = require("express");
const router = express.Router();
const {
  createUser,
  getAllUsers,
  getUserById,
  updateUserPutMethod,
  updateUserPatchMethod,
  deleteUser,
} = require("../controllers/users");

const validate = require("../middlewares/validate");
const { createUserSchema, updateUserSchema, updateUserPutSchema } = require("../utilts/validation/userValidation");
const { protect, restrictTo } = require("../middlewares/auth");

router.post("/",validate(createUserSchema), createUser);
router.get("/", protect, restrictTo("admin"), getAllUsers);
router.get("/:id", protect, getUserById);
router.put("/:id", protect,validate(updateUserPutSchema), updateUserPutMethod);
router.patch("/:id", protect,validate(updateUserSchema), updateUserPatchMethod);
router.delete("/:id", protect, restrictTo("admin"), deleteUser);

module.exports = router;
