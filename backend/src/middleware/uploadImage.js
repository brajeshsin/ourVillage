import multer from "multer";

const acceptedMimeTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

const uploadImage = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
  },
  fileFilter: (_req, file, callback) => {
    if (!acceptedMimeTypes.has(file.mimetype)) {
      const error = new Error("Only JPEG, PNG, WebP, and GIF images are supported");
      error.status = 400;
      return callback(error);
    }

    return callback(null, true);
  },
});

export default uploadImage;
