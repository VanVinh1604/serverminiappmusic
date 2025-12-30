const mongoose = require('mongoose');

const SongSchema = new mongoose.Schema({
  songId: { type: String, required: true },
  title: String,
  artist: String,
  cover: String,
  duration: String
}, { _id: false });

const RecentlyPlayedSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  song: { type: SongSchema, required: true },
  playedAt: { type: Date, default: Date.now }
});

// 1 user + 1 song chỉ tồn tại 1 record
RecentlyPlayedSchema.index({ userId: 1, "song.songId": 1 }, { unique: true });

module.exports = mongoose.model('RecentlyPlayed', RecentlyPlayedSchema);
