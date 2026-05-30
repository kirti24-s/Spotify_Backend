const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const albumSchema = new mongoose.Schema({
    title:{
        type:String,
        required: true,
    },
    url:{
        type: String
    },
    musics:[{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Musics"
    }],
    artist:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true
    }
})
const albumModel = mongoose.model('album',albumSchema)
module.exports = albumModel;





