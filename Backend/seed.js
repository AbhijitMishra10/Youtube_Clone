import mongoose from "mongoose"
import User from "./models/User.js"
import Channel from "./models/Channel.js"
import Video from "./models/Video.js"
import dotenv from "dotenv"

dotenv.config()
const MONGO_URL = process.env.MONGO_URL 

async function seed() {
    try {
        await mongoose.connect(MONGO_URL)
        console.log("Connected to MongoDB")

        // Clear existing data
        await User.deleteMany({})
        await Channel.deleteMany({})
        await Video.deleteMany({})

        // Create users
const user = await User.create({
            username: "JohnDoe",
            email: "john@example.com",
            password: "hashedpassword1",
            avatar: "https://i.pravatar.cc/150?img=1",
            channels: []
})

const channel = await Channel.create({
            channelId: "channel1",
            channelName: "Code with John",
            owner: user._id,
            description: "Tech reviews and unboxings",
            banner: "https://placehold.co/600x200",
            subscribers: 1200,
            videos: []
})

const categories = ["Tech", "Music", "Education", "Entertainment", "Sports"]

const videosData = Array.from({length: 35}, (_, index) => {
    const idNum = (i + 1).toString().padStart(2, '0')
    return {
        videoId: `video${idNum}`,
        title: `Sample Video Title ${idNum}`,
        thumbnailUrl: `https://via.placeholder.com/300?text=Video+${idNum}`,
        description: `This is a description for Sample Video Title ${idNum}.`,
        channelId: channel._id,
        uploader: user._id,
        views: Math.floor(Math.random() * 10000),
        likes: Math.floor(Math.random() * 1000),
        dislikes: Math.floor(Math.random() * 100),
        uploadDate: new Date(Date.now() - Math.floor(Math.random() * 1000000000)),
        category: categories[Math.floor(Math.random() * categories.length)],
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
    }
})

const videos = await Video.insertMany(videosData)

channel.videos.push(videos.map(v => v._id))
await channel.save()

user.channels.push(channel._id)
await user.save()

console.log("Database seeded successfully")
        process.exit(0)
    } catch (error) {
        console.error("Error seeding database:", error)
        process.exit(1)
    }    
}

seed()






