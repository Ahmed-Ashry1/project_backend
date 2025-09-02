const multer = require("multer");
const path = require("path");

const maxSize = 2 * 1024 * 1024;

const disStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads"),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${file.fieldname}${ext}`);
  }
});

const fileFilter = (req, file, cb) => {
  if (!file.mimetype.startsWith("image/")) {
    return cb(new Error("Only images are allowed!"), false);
  }
  cb(null, true);
};

const memoryStorage = multer.memoryStorage();

const uploadLocal = multer({ storage: disStorage, limits: { fileSize: maxSize }, fileFilter });
const uploadCDN = multer({ storage: memoryStorage, limits: { fileSize: maxSize }, fileFilter });

module.exports = { uploadLocal, uploadCDN };
