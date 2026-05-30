const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth.route");
const musicRoutes = require("./routes/music.route");
const { getAllMusics } = require("./controllers/music.controller");
const { getAllAlbums } = require("./controllers/music.controller");
const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/music", musicRoutes);
app.use("/api/music", getAllMusics);
app.use("/api/music", getAllAlbums);
module.exports = app;
