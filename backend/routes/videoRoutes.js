const express = require("express");
const Video = require("../models/Video");
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });
    res.json({ success: true, data: videos });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Saves metadata and a hosted URL; connect a storage provider for raw file uploads.
router.post("/", async (req, res) => {
  try {
    const { title, destination, url, thumbnail } = req.body;
    const video = await Video.create({ title, destination, url, thumbnail });
    res.status(201).json({ success: true, data: video });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

module.exports = router;
