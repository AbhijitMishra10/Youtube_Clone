// Importing the necessary packages and files
import express from 'express'
import Video from '../models/Video.js'
import authMiddleware from '../middleware/authMiddleware.js'
import Channel from '../models/Channel.js'
// Creating a new router instance
const router = express.Router()
// Function to shape the video document for client response


const withChannelForClient = (videoDoc) => {
    // If no video document, return as is
    if(!videoDoc) return videoDoc
    // Shaping the video document to include channel details
    const v = typeof videoDoc.toObject === 'function' ? videoDoc.toObject() : videoDoc
    const ch = v.channelId && typeof v.channelId === 'object' 
    ? {channelId: v.channelId.channelId, channelName: v.channelId.channelName}
    : null 
    return {...v, channel: ch} //shaping the response for client
}
// Get method to get all the videos present already
router.get("/",async(req,res) => {
    try{
        // Destructuring the query parameters for search and category filtering
        const{search, category} = req.query //search by title, filter by category
        let query = {} //initial empty query
        // Adding search and category filters to the query if present
        if(search) { 
            query.title = {$regex: search, $options: 'i'} //For case-insensitive searches
        } 
        if(category){
            query.category = category
        }
// Finding all videos and populating channel details
        const videos = await Video.find(query).populate({
        path: 'channelId',
        select: 'channelId channelName'
    })
    const shaped = videos.map(v => ({
        ...v.toObject(),
        channel: v.channelId
        ? {channelId: v.channelId.channelId, channelName: v.channelId.channelName}
        : null
    }))
    res.json(shaped) //shaping the response for client
   } 
   // Error handling
   catch(err) {
        res.status(500).json({message: "Server Error"})
   }
})
// Getting a video by a particular videoId
router.get("/:id", async(req,res) => {
    try{
        // Finding the video by videoId and populating channel details
        const video = await Video.findOne({videoId: req.params.id}).populate({
            path: 'channelId',
            select: 'channelId channelName'
        })
        if(!video) return res.status(404).json({message: "Video not found"})
        
        const shaped = {
        ...video.toObject(),
        channel: video.channelId
        ? {channelId: video.channelId.channelId, channelName: video.channelId.channelName}
        : null
    }
    res.json(shaped) //shaping the response for client
    
    } 
    // Error handling
    catch(err) {
        res.status(500).json({message: "Server Error"})
    }
})
// Creating a sample video card, when a new post method having the details is sent
router.post("/seed",async(req,res)=>{
    // This is just a sample endpoint to demonstrate video posting
    try {
    res.json({message: "Remove or adjust this endpoint for real data"})
    }
    // Error handling
    catch(err) {
        res.status(500).json({message: "Error posting video"})
    }
})
// Post method for uploading a new video
router.post("/",authMiddleware, async(req,res) => {
    console.log("Upload request body:", req.body);
    try{
        // Destructuring the request body to get video details
        const {videoId, title, thumbnailUrl, description, channelId, category, videoUrl} = req.body
        const channel = await Channel.findById(channelId)
        if(!channel) return res.status(400).json({message: "Invalid Channel"})
        
        if(String(channel.owner) !== req.user.id) return res.status(403).json({message: "Not Channel Owner"})
            // Creating a new video instance
            const newVideo = new Video({
            videoId,
            title,
            thumbnailUrl,
            description,
            channelId,
            uploader: req.user.id,
            category,
            videoUrl
        })
        // Saving the new video to the database
        await newVideo.save()
        
        await Channel.findByIdAndUpdate(channelId, {$addToSet: {videos: newVideo._id}})
        
        res.json(newVideo) //shaping the response for client
    }
    // Error handling
    catch(err) {
        console.error(err)
        res.status(500).json({message: "Error uploading video"})
    }
})
// Put method for updating a video's details by videoId
router.patch("/:id", authMiddleware,async(req,res) => {
    try{
        // Finding the video and checking if the requester is the owner of the channel
        const v = await Video.findOne({videoId: req.params.id}).populate('channelId','owner')
        if(!v) return res.status(404).json({message: "Video not found"})
        if(String(v.channelId.owner) !== req.user.id) return res.status(403).json({message: "Invalid Owner"})
           // Destructuring the request body to get updated video details
        const{title, description, thumbnailUrl, category, videoUrl} = req.body 
        const updated = await Video.findOneAndUpdate(
            {videoId: req.params.id},
            {$set: {title, description,thumbnailUrl,category,videoUrl}},
            {new: true}
        )  
        res.json(updated) //shaping the response for client 
    } 
    // Error handling
    catch(err) {
        res.status(500).json({message: "Error updating video"})
    }
})
router.put("/:id", authMiddleware,async(req,res) => {
    try{
        // Finding the video and checking if the requester is the owner of the channel
        const v = await Video.findOne({videoId: req.params.id}).populate('channelId','owner')
        if(!v) return res.status(404).json({message: "Video not found"})
        if(String(v.channelId.owner) !== req.user.id) return res.status(403).json({message: "Invalid Owner"})
           // Destructuring the request body to get updated video details
        const{title, description, thumbnailUrl, category, videoUrl} = req.body 
        const updated = await Video.findOneAndUpdate(
            {videoId: req.params.id},
            {$set: {title, description,thumbnailUrl,category,videoUrl}},
            {new: true}
        )  
        res.json(updated) //shaping the response for client 
    } 
    // Error handling
    catch(err) {
        res.status(500).json({message: "Error updating video"})
    }
})
//delete method for deleting a video by videoId
router.delete("/:id", authMiddleware,async(req,res) => {
    try{
        // Finding the video and checking if the requester is the owner of the channel
        const v = await Video.findOne({videoId: req.params.id}).populate('channelId','owner')
        if(!v) return res.status(404).json({message: "Video not found"})
        if(String(v.channelId.owner) !== req.user.id) return res.status(403).json({message: "Invalid Owner"})
        // Removing the video reference from the channel's videos array and deleting the video   
        await Channel.findByIdAndUpdate(v.channelId, {$pull:{videos: v._id}}) 
        await v.deleteOne() //deleting the video
        res.json({message: "Video deleted"}) //success response
    } 
    // Error handling
    catch(err) {
        res.status(500).json({message: "Error deleting video"})
    }
})
//post method for liking a video
router.post("/:id/like",authMiddleware,async(req,res) => {
    try{
        // Incrementing the like count of a video by 1
        const video = await Video.findOneAndUpdate(
            {videoId: req.params.id},
            {$inc: {likes: 1}},
            {new: true}
        ).populate('channelId', 'channelId channelName') //populating channel details
        res.json({
            ...video.toObject(),
            channel: video.channelId
            ? {channelId: video.channelId.channelId, channelName: video.channelId.channelName}
            : null
        }) //shaping the response for client
    }
    // Error handling
    catch(err) {
        res.status(500).json({message: "Error liking video"})
    }
})
//post method for disliking a video
router.post("/:id/dislike",authMiddleware,async(req,res) => {
    // Incrementing the dislike count of a video by 1
    try{
        const video = await Video.findOneAndUpdate(
            {videoId: req.params.id},
            {$inc: {dislikes: 1}},
            {new: true}
        ).populate('channelId', 'channelId channelName') //populating channel details
        res.json({
            ...video.toObject(),
            channel: video.channelId
            ? {channelId: video.channelId.channelId, channelName: video.channelId.channelName}
            : null
        }) //shaping the response for client
    }
    // Error handling
    catch(err) {
        res.status(500).json({message: "Error disliking video"})
    }
})
// Increment view count
router.patch("/:id/view", async(req,res) => {
    // Incrementing the view count of a video by 1
    try{
        // Finding the video by videoId and incrementing its views
        const doc = await Video.findOneAndUpdate(
            {videoId: req.params.id},
            {$inc: {views: 1}},
            {new: true}
        ).populate('channelId', 'channelId channelName') //populating channel details
        // If video not found, sending a 404 response
        if(!doc) return res.status(404).json({message: "Video not found"})
        res.json({
            ...doc.toObject(),
            channel: doc.channelId
            ? {channelId: doc.channelId.channelId, channelName: doc.channelId.channelName}
            : null
        })//shaping the response for client    
    }
    // Error handling
    catch (err) {
        res.status(500).json({message: "Error incrementing view"})
    }
})
//exporting router by default export type
export default router