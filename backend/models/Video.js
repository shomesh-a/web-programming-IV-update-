const mongoose = require("mongoose");

const videoSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  destination: { type: String, required: true, trim: true },
  url: { type: String, default: "" },
  thumbnail: { type: String, default: "" }
}, { timestamps: true });

module.exports = mongoose.models.Video || mongoose.model("Video", videoSchema);
