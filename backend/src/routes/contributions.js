import { Router } from "express";
import { createContribution, listContributions } from "../controllers/contributionController.js";
import uploadImage from "../middleware/uploadImage.js";

const router = Router();

router.get("/", listContributions);
router.post("/", uploadImage.single("image"), createContribution);

export default router;
