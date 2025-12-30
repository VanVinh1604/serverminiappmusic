const express = require("express");
const router = express.Router();
const Device = require("../models/Device");

router.post("/register", async (req, res) => {
  const { userId, deviceId, deviceName } = req.body;

  let device = await Device.findOne({ deviceId });

  if (!device) {
    device = await Device.create({
      userId,
      deviceId,
      deviceName,
    });
  }

  res.json({ success: true });
});

module.exports = router;
