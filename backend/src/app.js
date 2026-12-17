import cors from "cors";
import express from "express";
import multer from "multer";
import uploadsDirectory from "./config/uploads.js";
import apiRoutes from "./routes/index.js";

const app = express();

app.use(cors({
  origin: process.env.CLIENT_ORIGIN
    ?? (process.env.VERCEL ? true : "http://localhost:5173"),
}));
app.use(express.json());
app.use(
  "/uploads",
  express.static(uploadsDirectory, {
    dotfiles: "deny",
    index: false,
    setHeaders: (res) => res.setHeader("X-Content-Type-Options", "nosniff"),
  }),
);
app.use("/api", apiRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use((error, _req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof multer.MulterError) {
    const status = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
    return res.status(status).json({ error: error.message });
  }

  if (error.status === 400) {
    return res.status(400).json({ error: error.message });
  }

  console.error("Request failed:", error);
  return res.status(500).json({ error: "Internal server error" });
});

export default app;
