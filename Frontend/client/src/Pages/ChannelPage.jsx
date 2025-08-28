// importing necessary modules
import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios' 
import UploadVideo from './UploadVideo'
import { AuthContext } from '../context/AuthContext'
//creating a channelPage component
function ChannelPage() {
  const{id} = useParams() //channelId from params
  const {user} = useContext(AuthContext) // to get user info
  const[channel,setChannel] = useState(null) // to store channel data
  const[loading, setLoading] = useState(true) // to manage loading state
  const[error,setError] = useState('') // to manage error state
  const navigate = useNavigate()  // to navigate programmatically
// creating an axios instance with baseURL and interceptor to include token in headers
  const API = axios.create({baseURL: "http://localhost:5050/api"})
//API interceptor to include token in headers    
  API.interceptors.request.use((req) => {
    const token = localStorage.getItem("token")
    if(token) req.headers.Authorization = `Bearer ${token}`
    return req
  })
// function to fetch channel data
  const fetchChannel = async() => {
    setLoading(true)
    setError("")
    // API call
    try{
        const res = await API.get(`/channels/${id}`)
        setChannel(res.data)
    }
    // Error handling
    catch (err) {
        console.error(err)
        setError(err?.response?.data?.message || "Failed to load channel")
    }
    // finally block to set loading to false
    finally {
        setLoading(false)
    }
  }
  //   API fetching
  useEffect(() => {
    fetchChannel()
    },[id])
// function to handle subscribe
    const handleSubscribe = async () => {
        // API call
        try{
        const res = await API.post(`/channels/${id}/subscribe`)
        await fetchChannel()
        }
        // Error handling
        catch (err) {
        console.error(err)
        setError(err?.response?.data?.message || "Failed to Subscribe")
    }
}
// function to handle video deletion
    const handleDeleteVideo = async (vidId) => {
        // API call
        try{
        await API.delete(`/videos/${vidId}`)
        fetchChannel()
        }
        // Error handling
        catch (err) {
        console.error(err)
        setError(err?.response?.data?.message || "Failed to delete video")
    }
}
// handling different states
    if(loading) return <p>Loading Channel...</p>
    if(error) return <p style={{color: 'red'}}>{error}</p>
    if(!channel) return <p>Loading...</p>
//UI part of the channel page 
    console.log("channel.owner._id:", channel.owner?._id);
    console.log("user.userId:", user?.userId);


    return (
    <div>
        {channel.banner && (
        <img src={channel.banner} alt="banner" className='channel-banner'/>
        )}
        {/* Displaying channel details */}
    <div className='channel-info'>
        <h2>{channel.channelName}</h2>
        <p>{channel.description}</p>
        <p>{channel.subscribers} subscribers</p>
        {/* Subscribe button */}
        <button className='subscribe-btn' onClick={handleSubscribe}>Subscribe</button>
        </div>
        {/* Displaying videos of the channel */}        
        <div className='channel-videos'>
        <h3>Videos</h3>
        {/* Video grid */}
        <div className='video-grid'>
            {Array.isArray(channel.videos) && 
            channel.videos.map((video) => (
            <div key={video.videoId || video._id}>
            <img src={video.thumbnailUrl} alt={video.title} style={{width: '100%'}}></img>
            <div className='video-info'>
            <h3>{video.title}</h3>
            </div>
            {/* Edit and Delete buttons for channel owner */}
            {String(channel.owner?._id) === String(user?.userId) && (
                <div className='action-buttons'>
                    <button onClick={() => navigate(`/video/${video.videoId}/edit`)}>Edit</button>
                    <button onClick={() => handleDeleteVideo(video.videoId)}>Delete</button>
                </div>
            )}    
        </div>
        ))}
        </div>
        </div>
        {/* Upload video section for channel owner */}
        {String(channel.owner?._id || channel.owner?.id || channel.owner) === String(user?.userId) && (
        <div className='upload-form'>
            {/* Upload video component */}
        <h3>Add New Videos</h3>
        <UploadVideo channelId={channel._id}/>
        </div>
        )}
        </div>
  )
}
// exporting the component
export default ChannelPage