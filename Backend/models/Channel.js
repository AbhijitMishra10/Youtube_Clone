// Importing mongoose from mongoose library
import mongoose from 'mongoose'
// Creating a new ChannelSchema
const channelSchema = new mongoose.Schema({
    channelId: {type: String, required: true, unique: true},
    channelName: {type: String, required: true},
    owner: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
    description: {type: String},
    banner: {type: String, default: ""},
    subscribers: {type: Number, default: 0},
    videos: [{type: mongoose.Schema.Types.ObjectId, ref: "Video"}]
})
// Exporting the model by default export
export default mongoose.model("Channel", channelSchema)