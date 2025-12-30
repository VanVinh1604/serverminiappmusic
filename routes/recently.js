const express = require('express');
const router = express.Router();
const RecentlyPlayed = require('../models/RecentlyPlayed');

/**
 * POST /api/recently
 * body: { userId, song }
 */
router.post('/', async (req, res) => {
  try {
    const { userId, song } = req.body;

    if (!userId || !song || !song.songId) {
      return res.status(400).json({ message: 'Missing data' });
    }

    // Upsert: nếu tồn tại → update, không → insert
    await RecentlyPlayed.findOneAndUpdate(
      { userId, "song.songId": song.songId },
      {
        $set: {
          song,
          playedAt: new Date()
        }
      },
      { upsert: true, new: true }
    );

    // Giữ tối đa 10 bài
    const records = await RecentlyPlayed
      .find({ userId })
      .sort({ playedAt: -1 });

    if (records.length > 10) {
      const excess = records.slice(10);
      const ids = excess.map(r => r._id);
      await RecentlyPlayed.deleteMany({ _id: { $in: ids } });
    }

    res.json({ message: 'Added to recently played' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * GET /api/recently/:userId
 */
router.get('/:userId', async (req, res) => {
  try {
    const data = await RecentlyPlayed
      .find({ userId: req.params.userId })
      .sort({ playedAt: -1 });

    res.json(data);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
