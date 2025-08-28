//importing necessary modules
import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link, useLocation } from 'react-router-dom'
//Creating a Home components, to render all the videos
function Home() {
  const[videos,setVideos] = useState([]) // to store videos data
  const[loading,setLoading] = useState(true) // to manage loading state
  const[error, setError] = useState("") // to manage error state
  const location = useLocation() // to get current location
  const currentCategory = new URLSearchParams(location.search).get("category") // to get current category from URL
  // useEffect to fetch videos data from the server
  useEffect(() => {
      const fetchVideos = async() => {
      setLoading(true)
      setError("")
      // API call
      try {  
      const searchParams = new URLSearchParams(location.search)
      const search = searchParams.get("search") || ""
      const category = searchParams.get("category") || ""
      const res = await axios.get("http://localhost:5050/api/videos", {
        params: {search, category}
      })
      console.log("Fetched Videos:", res.data)
      // setting the videos data
      setVideos(res.data)
    } 
    // Error handling
    catch(err){
    console.error(err)
    setError("Failed to load videos")
    } 
    // finally block to set loading to false
    finally {
    setLoading(false)
    }
  }
  // calling the fetchVideos function
  fetchVideos()
},[location.search])  // dependency array to refetch when search or category changes
  //Returning a video element
  return (
    <div className='home-container'>
        <h2>Video Grid</h2>
        {/* Category Selection Links */}
        <div className='filters'>
          <Link to='/' style={{fontWeight: !currentCategory ? "bold" : "normal"}}>All</Link>{" | "}
          <Link to='/?category=Tech' style={{fontWeight: currentCategory === "Tech" ? "bold" : "normal"}}>Tech</Link>{" | "}
          <Link to='/?category=Music' style={{ fontWeight: currentCategory === "Music" ? "bold" : "normal"}}>Music</Link>{" | "}
          <Link to='/?category=Sports' style={{fontWeight: currentCategory === "Sports" ? "bold" : "normal"}}>Sports</Link>
        </div>
        {/* Conditional rendering based on loading, error, and videos state */}
        {loading && <p>Loading Videos...</p>}
        {error && <p style={{ color: "red" }}> {error} </p>}
        {!loading && videos.length === 0 && <p> No videos found </p>}
        {/* Video Grid */}
        <div className='video-grid'>
            {/* Mapping through videos and displaying each video */}
            {videos.map(video => (
                <div key={video.videoId}>
                <img src={video.thumbnailUrl} alt={video.title} style={{width: '100%', height: 'auto', borderRadius: 8}}/>
                <div className='video-info'>
                <h3>{video.title}</h3>
                <p>{video.channel?.channelName || "Unknown Channel"}</p>
                <p>{video.views} views</p>
                <Link to={`/video/${video.videoId}`}>Watch</Link>
                </div>
                </div>
            ))}
        </div>
    </div>
  )
}
//exporting by default export type
export default Home