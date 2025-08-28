// Importing necessary modules for the application
import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import cors from 'cors'
// Importing router
import authRoutes from './routes/auth.js'
// Importing the video router
import videoRoutes from './routes/video.js'
// Importing comment routes 
import commentRoutes from './routes/comments.js'
// Importing channel routes 
import channelRoutes from './routes/channels.js'
// coniguring dotenv, to use data from the .env file
dotenv.config()
// creating a new express instance and calling it as app
const app = express()
// json middleware to use to parse the data
app.use(express.json())
// using cors middleware, for smooth use of the app in different environments
app.use((req,res,next) => {
    res.header("Access-Control-Allow-Origin", "*")
    req.header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE")
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization")
    if(req.method === 'OPTIONS'){
        res.header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE")
        return res.status(200).json({})
    }
    next()
})

app.options(/.*/, cors()) // Enable pre-flight for all routes
// Middleware for /api/auth route
app.use("/api/auth", authRoutes)
// Middleware for /api/videos route
app.use("/api/videos", videoRoutes)
// Middleware for /api/comments
app.use("/api/comments", commentRoutes)
// Middleware for /api/channels
app.use("/api/channels", channelRoutes)
//Mongodb Connections
mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("MongoDB is connected"))
    .catch((err) => console.log(err))
// Root Route
app.get("/",(req,res) => {
    res.send("Youtube Clone Backend is up and Running!!!")
})
// Error handling middleware
app.use((err,req,res,next) => {
    console.error(err.stack)
    res.status(err.status || 500).json({message: err.message || "Internal Server Error"})
})
// Defining the port from environment variables or using 5000 as default 
const PORT = process.env.PORT || 5000
// Listening to the server
app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
})