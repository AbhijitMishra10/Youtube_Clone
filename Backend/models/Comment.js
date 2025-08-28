// Importing mongoose library 
import mongoose from "mongoose";
// Creating a commentSchema with basic fields
const commentSchema = mongoose.Schema({
    videoId: {type: String, required: true},
    userId: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
    text: {type: String, required: true},
    timestamp: {type: Date, default: Date.now}
})
// Exporting by default export type
export default mongoose.model("Comment", commentSchema)
