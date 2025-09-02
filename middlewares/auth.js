const jwt = require("jsonwebtoken");
const User = require("../models/user");
const AppError = require("../utilts/AppError");

const protect = async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) throw new AppError("You are not logged in", 401);

  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  const currentUser = await User.findById(decoded.id);
  if (!currentUser) throw new AppError("The user no longer exists", 401);

  req.user = currentUser;
  next();
};

const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      throw new AppError("You do not have permission", 403);
    }
    next();
  };
};

module.exports = { protect, restrictTo };
