import { Router } from "express";
import { createImage } from "../controllers/imageController.js";
import uploadImage from "../middleware/uploadImage.js";
import contributionRoute from "./contributions.js";
import healthRoute from "./health.js";

const router = Router();

router.use("/health", healthRoute);
router.use("/contributions", contributionRoute);
router.post("/images", uploadImage.single("image"), createImage);

export default router;
