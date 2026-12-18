import Contribution, {
  contributionCategories,
  contributionCultureItems,
  contributionCultureSections,
} from "../models/contribution.js";
import { storeUploadedImage } from "../services/imageStorage.js";

const cultureItemsBySection = {
  festivals: ["holi", "diwali", "navratri", "makar-sankranti"],
  faith: ["temple-worship", "family-traditions", "seasonal-rituals", "community-customs"],
  food: ["traditional-meals", "seasonal-produce", "village-kitchens", "daily-routines"],
};

function badRequest(message) {
  const error = new Error(message);
  error.status = 400;
  return error;
}

export async function createContribution(req, res) {
  const body = req.body ?? {};
  const { type, category, cultureSection, cultureItem, title, description } = body;

  if (type !== "image") {
    throw badRequest("Type must be 'image'");
  }

  if (!contributionCategories.includes(category)) {
    throw badRequest("Please select a valid category");
  }

  if (cultureSection && !contributionCultureSections.includes(cultureSection)) {
    throw badRequest("Please select a valid culture section");
  }

  if (cultureItem && !contributionCultureItems.includes(cultureItem)) {
    throw badRequest("Please select a valid culture item");
  }

  if (cultureSection && !cultureItem) {
    throw badRequest("Please select an item from the culture section");
  }

  if (cultureItem && !cultureSection) {
    throw badRequest("Please select a culture section");
  }

  if (cultureSection && !cultureItemsBySection[cultureSection].includes(cultureItem)) {
    throw badRequest("Please select an item that belongs to the culture section");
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
    cultureSection: cultureSection || undefined,
    cultureItem: cultureItem || undefined,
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
