const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/auth.routes");
const favoriteRoutes = require("./routes/favorite.routes");
const deviceRoutes = require("./routes/device.routes");
const playlistRoutes = require("./routes/playlist.routes");

const app = express();

// ===== CONNECT DB =====
connectDB();

// ===== MIDDLEWARE =====
app.use(cors());
app.use(express.json());

// ===== ROUTES =====
app.use("/api/auth", authRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/device", deviceRoutes);
app.use("/api/playlists", playlistRoutes);

// ===== TEST ROOT =====
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});



// ===== START SERVER =====
app.listen(3000, () => {
  console.log("🚀 Server started at http://localhost:3000");
});
