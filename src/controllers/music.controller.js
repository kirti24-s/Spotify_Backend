const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();
const bcrypt = require("bcryptjs");
const { uploadFile } = require("../services/storage.service");
const albumModel = require("../model/album.model");
const musicModel = require("../model/music.model");

const addMusic = async (req, res) => {
  const { title } = req.body;
  const file = req.file;

  if (!file || !title) {
    return res
      .status(400)
      .json({ message: "music file and title are required" });
  }

  const result = await uploadFile(file.buffer.toString("base64"));

  const music = await musicModel.create({
    url: result.url,
    title,
    artist: req.user.id,
  });

  return res.status(201).json({
    message: "Music created successfully",
    music: {
      id: music._id,
      url: music.url,
      title: music.title,
      artist: music.artist,
    },
  });
};

const createAlbum = async (req, res) => {
  const { title, url, musicsIds } = req.body;

  const album = await albumModel.create({
    title,
    url,
    artist: req.user.id,
    musics: musicsIds,
  });

  return res.status(201).json({
    message: "Album created successfully",
    album: {
      id: album._id,
      url: album.url,
      title: album.title,
      artist: album.artist,
    },
  });
};

const getAllMusics = async (Req, res) => {
  console.log("getAllMusics called");
  const musics = await musicModel.find().populate("artist");

  res.status(200).json({
    message: "Musics fetched successfully",
    musics,
  });
};

const getAllAlbums = async (req, res) => {
  console.log("getAllAlbums called");
  const albums = await albumModel.find();
  res.status(200).json({
    message: "Albums fetched successfully",
    albums,
  });
};

const getAlbumById = async (req, res) => {
  const albumId = req.params.albumId;

  const album = await albumModel
    .findById(albumId)
    .populate("artist", "username email")
    .populate("musics", "title url");

  return res.status(200).json({
    message: "Album fetched successfully",
    album: album,
  });
  if (!album) {
    return res.status(404).json({
      message: "Album not found",
    });
  }
};

module.exports = {
  addMusic,
  createAlbum,
  getAllMusics,
  getAllAlbums,
  getAlbumById
};

