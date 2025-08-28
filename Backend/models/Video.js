// Backend/models/Video.js
import mongoose from 'mongoose'
// Creating a schema for Video model
const videoSchema = new mongoose.Schema({
    // Defining fields for the Video schema
    videoId: {type: String, required: true, unique: true},
    title: {type: String, required: true},
    thumbnailUrl: {type: String, required: true},
    description: {type: String},
    channelId: {type: mongoose.Schema.Types.ObjectId, ref: "Channel"},
    uploader: {type: String},
    views: {type: Number, default: 0},
    likes: {type: Number, default: 0},
    dislikes: {type: Number, default: 0},
    uploadDate: {type: Date, default: Date.now},
    category: {type: String, default: "General"},
    videoUrl: {type: String, default: ""}
})
// Exporting the model by default export
export default mongoose.model("Video",videoSchema)