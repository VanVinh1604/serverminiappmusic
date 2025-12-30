const express = require("express");
const router = express.Router();
const Favorite = require("../models/favorite.model");

// GET favorites by user
router.get("/:userId", async (req, res) => {
  try {
    const favorites = await Favorite.find({ userId: req.params.userId });

    const songs = favorites.map(f => ({
      id: f.songId,
      title: f.title,
      artist: f.artist,
      url: f.url,
      coverUrl: f.coverUrl,
      duration: f.duration,
    }));

    res.json({ success: true, favorites: songs });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

// ADD favorite
router.post("/", async (req, res) => {
  try {
    const { userId, song } = req.body;

    if (!song?.id) {
      return res.status(400).json({ success: false });
    }

    const existed = await Favorite.findOne({
      userId,
      songId: song.id,
    });

    if (existed) return res.json({ success: true });

    await Favorite.create({
      userId,
      songId: song.id,
      title: song.title,
      artist: song.artist,
      url: song.url,
      coverUrl: song.coverUrl,
      duration: song.duration,
    });

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

// REMOVE favorite
router.delete("/", async (req, res) => {
  try {
    const { userId, songId } = req.body;
    await Favorite.deleteOne({ userId, songId });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

module.exports = router; // ⬅️ BẮT BUỘC
