const mongoose = require("mongoose");

const SongSchema = new mongoose.Schema({
  id: String,
  title: String,
  artist: String,
  url: String,
  coverUrl: String,
});

const PlaylistSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  name: { type: String, required: true },
  songs: [SongSchema],
}, { timestamps: true });

module.exports = mongoose.model("Playlist", PlaylistSchema);
