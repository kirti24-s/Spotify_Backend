const express = require("express");

const {
  addMusic,
  createAlbum,
  getAllMusics,
  getAllAlbums,
  getAlbumById,
} = require("../controllers/music.controller");

const multer = require("multer");

const { authArtist, authUser } = require("../middlewares/auth.middleware");

const upload = multer({
  storage: multer.memoryStorage(),
});

const router = express.Router();

router.post("/upload", authArtist, upload.single("music"), addMusic);
router.post("/album", authArtist, createAlbum);
router.get("/", authUser, getAllMusics);
router.get("/albums", authUser, getAllAlbums);
router.get("/albums/:albumId", authUser, getAlbumById);
module.exports = router;
