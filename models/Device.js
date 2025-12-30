const mongoose = require("mongoose");

const deviceSchema = new mongoose.Schema({
  userId: String,
  deviceId: String,
  deviceName: String,
});

module.exports = mongoose.model("Device", deviceSchema);
