import { storeUploadedImage } from "../services/imageStorage.js";

export async function createImage(req, res) {
  if (!req.file) {
    return res.status(400).json({ error: "An image file is required in the 'image' field" });
  }

  const storedImage = await storeUploadedImage(req.file);

  return res.status(201).json({
    fileName: storedImage.fileName,
    mimeType: storedImage.mimeType,
    size: storedImage.size,
    url: storedImage.url,
  });
}
