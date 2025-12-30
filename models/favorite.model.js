const mongoose = require("mongoose");

const FavoriteSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  songId: { type: String, required: true },
  title: String,
  artist: String,
  url: String,
  coverUrl: String,
  duration: String,
}, { timestamps: true });

module.exports = mongoose.model("Favorite", FavoriteSchema);
