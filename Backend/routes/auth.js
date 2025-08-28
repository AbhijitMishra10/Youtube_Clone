// Importing necessary modules 
import express from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
// Importing the User Schema
import User from '../models/User.js'
// Importing the Channel Schema
import Channel from '../models/Channel.js'
// Configuring dotenv file
dotenv.config()
// Creating a router method, for routing purpose
const router = express.Router()
// Signup Route, for a new user
router.post("/signup", async(req,res) => {
    //Trying to register a new user
    try{
        const {username, email, password} = req.body
        // Check if the user already exists
        const existing = await User.findOne({email})
        if(existing) return res.status(400).json({message: "User already exists"})
        // Hashing the password before saving to the database
        const hashedPass = await bcrypt.hash(password, 10) 
        // Creating a new user instance    
        const newUser = new User({username, email, password: hashedPass})
        await newUser.save()
        // Sending a success response
        res.json({message: "User registered successfully"})        
    } 
    // Error handling
    catch(err) {
        res.status(500).json({message: "Server Error"})
    }
})
// Login Route
router.post("/login", async(req,res) => {
    // Trying to login a user
    try{
        const{email,password} = req.body
        const user = await User.findOne({email})
        if(!user) return res.status(400).json({message: "User not found"})
        //password matching    
        const passMatch = await bcrypt.compare(password, user.password)
        if(!passMatch) return res.status(400).json({message: "Invalid Credentials"})     
        //generating jwt token
        const token = jwt.sign({id: user._id}, process.env.ACCESS_TOKEN,{expiresIn: '1h'})    
        //finding if the user has a channel
        const channel = await Channel.findOne({owner: user._id}).select('channelId')
        res.json({token, username: user.username, userId: user._id, channelId: channel?.channelId || null})    
    } 
    // Error handling
    catch(err) {
        res.status(500).json({message: "Server Error"})
    }
})
// Exporting the router
export default router