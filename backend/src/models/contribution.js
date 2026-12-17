import mongoose from "mongoose";

const categories = ["village-life", "culture", "history", "places", "development", "people"];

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
});

export const contributionCategories = categories;
export default mongoose.model("Contribution", contributionSchema);
