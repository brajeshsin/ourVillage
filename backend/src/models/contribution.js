import mongoose from "mongoose";

const categories = ["village-life", "culture", "history", "places", "development", "people"];
const cultureSections = ["festivals", "faith", "food"];
const cultureItems = [
  "holi",
  "diwali",
  "navratri",
  "makar-sankranti",
  "temple-worship",
  "family-traditions",
  "seasonal-rituals",
  "community-customs",
  "traditional-meals",
  "seasonal-produce",
  "village-kitchens",
  "daily-routines",
];

const contributionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["image"],
      required: true,
    },
    category: {
      type: String,
      enum: categories,
      required: true,
    },
    cultureSection: {
      type: String,
      enum: cultureSections,
    },
    cultureItem: {
      type: String,
      enum: cultureItems,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1200,
    },
    imageUrl: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

contributionSchema.pre("validate", function validateContribution() {
  if (this.type === "image" && !this.imageUrl) {
    this.invalidate("imageUrl", "An image is required");
  }

  if (this.cultureSection && !this.cultureItem) {
    this.invalidate("cultureItem", "A culture item is required when a culture section is selected");
  }

  if (this.cultureItem && !this.cultureSection) {
    this.invalidate("cultureSection", "A culture section is required when a culture item is selected");
  }
});

export const contributionCategories = categories;
export const contributionCultureSections = cultureSections;
export const contributionCultureItems = cultureItems;
export default mongoose.model("Contribution", contributionSchema);
