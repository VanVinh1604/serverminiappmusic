const express = require("express");
const router = express.Router();
const Playlist = require("../models/playlist.model");

// 1. Tạo playlist
router.post("/create", async (req, res) => {
  const { userId, name } = req.body;
  if (!userId || !name) {
    return res.status(400).json({ error: "Missing fields" });
  }

  try {
    const playlist = new Playlist({ userId, name, songs: [] });
    await playlist.save();
    res.json(playlist);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// 2. Thêm bài hát vào playlist
router.patch('/:id/add-song', async (req, res) => {
  try {
    const playlistId = req.params.id;
    const { songId, title, artist, url, coverUrl } = req.body;

    const playlist = await Playlist.findById(playlistId);
    if (!playlist) return res.status(404).json({ success: false, message: 'Playlist not found' });

    // Kiểm tra trùng
    if (playlist.songs.some(s => s.id === songId)) {
      return res.status(400).json({ success: false, message: 'Song already exists in playlist' });
    }

    playlist.songs.push({ id: songId, title, artist, url, coverUrl });
    await playlist.save();

    res.json({ success: true, playlist });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// 3. Xóa bài hát khỏi playlist
router.patch('/:id/remove-song', async (req, res) => {
  try {
    const playlistId = req.params.id;
    const { songId } = req.body;

    if (!songId) {
      return res.status(400).json({ success: false, message: "Missing songId" });
    }

    const playlist = await Playlist.findById(playlistId);
    if (!playlist) {
      return res.status(404).json({ success: false, message: "Playlist not found" });
    }

    // Xóa bài hát
    const initialLength = playlist.songs.length;
    playlist.songs = playlist.songs.filter(s => s.id !== songId);

    if (playlist.songs.length === initialLength) {
      return res.status(404).json({ success: false, message: "Song not found in playlist" });
    }

    await playlist.save();

    res.json({ success: true, playlist });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
