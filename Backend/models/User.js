// Importing mongoose package from mongoose
import mongoose from "mongoose";
// Defining the structure of User documents in the database
const userSchema = new mongoose.Schema({
    username: {type: String, required: true, unique: true},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    avatar: {type: String, default: ""},
    channels: [{type: mongoose.Schema.Types.ObjectId, ref: "Channel"}]

})
// Exporting the model by default export
export default mongoose.model("User", userSchema)