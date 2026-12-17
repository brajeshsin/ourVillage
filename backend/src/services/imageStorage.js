import "dotenv/config";
import { v2 as cloudinary } from "cloudinary";
import { fileTypeFromBuffer } from "file-type";

const supportedImageTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export async function storeUploadedImage(file) {
  const detectedType = await fileTypeFromBuffer(file.buffer);
  if (!detectedType || !supportedImageTypes.has(detectedType.mime)) {
    const error = new Error("Only JPEG, PNG, WebP, and GIF images are supported");
    error.status = 400;
    throw error;
  }

  if (!process.env.CLOUDINARY_CLOUD_NAME
    || !process.env.CLOUDINARY_API_KEY
    || !process.env.CLOUDINARY_API_SECRET) {
    throw new Error("Cloudinary environment variables are not configured");
  }

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: process.env.CLOUDINARY_FOLDER ?? "gaon-village",
        resource_type: "image",
        allowed_formats: ["jpg", "jpeg", "png", "webp", "gif"],
      },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }

        if (!result?.secure_url) {
          reject(new Error("Cloudinary did not return an uploaded image URL"));
          return;
        }

        resolve({
          fileName: result.public_id,
          mimeType: detectedType.mime,
          size: result.bytes ?? file.size,
          url: result.secure_url,
        });
      },
    );

    uploadStream.end(file.buffer);
  });
}
