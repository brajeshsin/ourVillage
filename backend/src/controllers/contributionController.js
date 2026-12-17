import Contribution, { contributionCategories } from "../models/contribution.js";
import { storeUploadedImage } from "../services/imageStorage.js";

function badRequest(message) {
  const error = new Error(message);
  error.status = 400;
  return error;
}

export async function createContribution(req, res) {
  const body = req.body ?? {};
  const { type, category, title, description } = body;

  if (type !== "image") {
    throw badRequest("Type must be 'image'");
  }

  if (!contributionCategories.includes(category)) {
    throw badRequest("Please select a valid category");
  }

  if (!title?.trim()) {
    throw badRequest("A title is required");
  }

  if (!req.file) {
    throw badRequest("An image file is required");
  }
  const storedImage = await storeUploadedImage(req.file);

  const contribution = await Contribution.create({
    type,
    category,
    title: title.trim(),
    description: description?.trim() || undefined,
    imageUrl: storedImage.url,
  });

  return res.status(201).json(contribution);
}

export async function listContributions(req, res) {
  const { category } = req.query;
  const filter = { type: "image" };

  if (category && category !== "all") {
    filter.category = category;
  }

  if (category && category !== "all" && !contributionCategories.includes(category)) {
    throw badRequest("Please select a valid category");
  }

  const contributions = await Contribution.find(filter).sort({ createdAt: -1 }).lean();
  return res.json(contributions);
}
