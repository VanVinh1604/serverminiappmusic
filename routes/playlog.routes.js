router.post("/", async (req, res) => {
  const { userId, songId, title, duration } = req.body;

  await PlayLog.create({
    userId,
    songId,
    title,
    duration,
    playedAt: new Date(),
  });

  res.json({ success: true });
});
