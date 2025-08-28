// Importing necessary packages and files
import express from 'express'
import Comment from '../models/Comment.js'
// import auth from './auth.js'
import authMiddleware from '../middleware/authMiddleware.js'
// Creating a router instance
const router = express.Router()

// Creating a get route, to get all the comments for a videoId
router.get("/:videoId",async(req,res) => {
    try{
        // Finding all comments for a particular videoId and populating user details
        const comments = await Comment.find({videoId: req.params.videoId})
            .populate('userId', 'username') //populating only username field from User model
        res.json(comments.map(c => ({
            ...c.toObject(),
            userId: String(c.userId._id),
            username: c.userId.username
        })))
    }
    // Error handling
    catch(err) {
        res.status(500).json({message: "Server error"})
    }
})
// Creating a post request for adding a comment
router.post("/:videoId", authMiddleware, async(req,res) => {
    try{
        // Destructuring the text from the request body
        const {text} = req.body
        const newComment = new Comment({
            videoId: req.params.videoId,
            userId: req.user.id,
            text
        })
        // Saving the new comment to the database
        await newComment.save()
        res.json({
            ...newComment.toObject(),
            userId: String(newComment.userId)
        }) //shaping the response for client
    } 
    // Error handling
    catch(err) {
        res.status(500).json({message: "Server error"})
    }
})
// Update a comment(owner only)
router.put("/:id", authMiddleware, async(req,res) => {
    try{
        // Destructuring the text from the request body
        const {text} = req.body
        const c = await Comment.findById(req.params.id)
        if(!c) return res.status(404).json({message: "Not found"})
        if (String(c.userId) !== req.user.id) return res.status(403).json({message: "Invalid User"})
        c.text = text    //updating the text
        await c.save() //saving the updated comment
        res.json(c) //shaping the response for client
    }
    // Error handling
    catch(err) { 
        res.status(500).json({message: "Server error"})
    }
})
// Creating a delete route for deleting a comment
router.delete("/:id", authMiddleware, async(req,res) => {
   try{
    // Finding the comment by id and checking if the requester is the owner
        const c = await Comment.findById(req.params.id)
        if(!c) return res.status(404).json({message: "Not found"})   
        if(String(c.userId) !== req.user.id) return res.status(403).json({message: "Invalid User"})    
        await c.deleteOne()
        res.json({message: "Comment deleted"})
    }
    // Error handling
    catch(err) {
        res.status(500).json({message: "Server error"})
    }
})
//Exporting by default export type
export default router