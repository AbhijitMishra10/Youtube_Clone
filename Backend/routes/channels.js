// Importing necessary modules and middleware
import express from 'express'
import Channel from '../models/Channel.js'
import User from '../models/User.js'
import authMiddleware from '../middleware/authMiddleware.js'
// Creating a new router instance
const router = express.Router()
// Create a new channel (only logged-in user)
router.post("/", authMiddleware, async(req,res) => {
    // Trying to create a new channel
    try{
        const {channelId, channelName, description, banner} = req.body
        // Check if the channelId already exists
        const exists = await Channel.findOne({channelId})
        if(exists) return res.status(400).json({message: "ChannelId already exists"})
        // Creating a new channel instance    
        const newChannel = new Channel({
            channelId,
            channelName,
            description,
            banner,
            owner: req.user.id
        })
        // Saving the new channel to the database
        await newChannel.save()
        // Updating the user's channels array
        await User.findByIdAndUpdate(req.user.id, {$push: {channels: newChannel._id}})
        // Sending the newly created channel as a response
        res.json(newChannel)
    } 
    // Error handling
    catch(err) {
        res.status(500).json({message: "Server Error"})
    }
})
//get channel owned by the current user
router.get("/by-owner/me", authMiddleware, async(req,res) => {
    // Trying to find the channel owned by the logged-in user
    try{
        const ownedChannel = await Channel.findOne({owner: req.user.id}).populate('videos')
        if(!ownedChannel) return res.status(404).json({message: "No Channel found"})
        res.json(ownedChannel)
    } 
    // Error handling
    catch(err) {
        res.status(500).json({message: "Server error"})
    }
})
// Get channel details + its videos
router.get("/:id",async(req,res) => {
    try{
        //populate the owner and videos fields
        const channel = await Channel.findOne({ channelId: req.params.id})
            .populate("owner", "_id username email")
            .populate("videos")
        //if channel not found    
        if(!channel) return res.status(404).json({message: "Channel not found"})
        //shaping the response for client
        res.json(channel)
    } 
    // Error handling
    catch(err) {
        res.status(500).json({message: "Server error"})
    }
})
// subscribe simple counter
router.post("/:id/subscribe", async(req,res) => {
    try{
        // Incrementing the subscriber count by 1
        const channel = await Channel.findOneAndUpdate(
            { channelId: req.params.id},
            {$inc: {subscribers: 1}},
            {new: true}
        )    
        if(!channel) return res.status(404).json({message: "Channel not found"})
        res.json(channel)
    }
    // Error handling
    catch(err) {
        res.status(500).json({m: "Failed to subscribe"})
    }
     
})
// Export default type
export default router