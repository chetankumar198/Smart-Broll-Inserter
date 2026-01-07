import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";

import { extractAudio } from "../utils/ffmpeg.util.js";
import { transcribeAudio } from "../services/transcription.service.js";
import { matchBrolls } from "../services/matcher.service.js";
import { buildTimeline } from "../services/timeline.service.js";

const router = express.Router();

// --------------------
// Multer setup
// --------------------
const uploadDir = path.resolve("src/data/uploads");
const audioDir = path.resolve("src/data/audio");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

if (!fs.existsSync(audioDir)) {
  fs.mkdirSync(audioDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) =>
    cb(null, `${Date.now()}-${file.originalname}`)
});

const upload = multer({ storage });

// --------------------
// Health check
// --------------------
router.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

// --------------------
// Generate B-roll plan
// --------------------
router.post(
  "/generate",
  upload.fields([
    { name: "aroll", maxCount: 1 },
    { name: "brolls", maxCount: 10 }
  ]),
  async (req, res) => {
    try {
      const arollFile = req.files?.aroll?.[0];
      const brollFiles = req.files?.brolls || [];

      if (!arollFile) {
        return res.status(400).json({
          error: "A-Roll is required (form-data key: 'aroll')"
        });
      }

      // ---------- Extract audio ----------
      const videoPath = arollFile.path;
      const audioPath = path.join(
        audioDir,
        `${path.parse(videoPath).name}.wav`
      );

      await extractAudio(videoPath, audioPath);

      // ---------- Transcribe ----------
      const transcript = await transcribeAudio(audioPath);

      // ---------- Normalize B-rolls ----------
      const normalizedBrolls = brollFiles.map((file) => ({
        id: path.parse(file.originalname).name,
        path: file.path
      }));

      // ---------- Match & build timeline ----------
      const matches = await matchBrolls(transcript, normalizedBrolls);
      const timeline = buildTimeline(matches);

      // ---------- Response ----------
      res.json({
        transcript,
        timeline
      });
    } catch (err) {
      console.error("PLAN GENERATION ERROR:", err);
      res.status(500).json({ error: err.message });
    }
  }
);

export default router;
