// importing necessary modules and components
import React, { useContext, useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'
// creating a VideoPage component
function VideoPage() {
//  getting video id from params 
  const{id} = useParams()
  const {user} = useContext(AuthContext) // to get user info
  const[video,setVideo] = useState(null) // to store video data
  const[comments,setComments] = useState([]) // to store comments
  const[newComment, setNewComment] = useState("") // to store new comment input
  const[loading, setLoading] = useState(true) // to manage loading state
  const[error, setError] = useState("") // to manage error state
// fetching video and comments data from the server  
  useEffect(() => {
    const fetchData = async() => {
        setLoading(true)
        setError("")
        // API calls
        try{
            const videoRes = await axios.get(`http://localhost:5050/api/videos/${id}`)
            setVideo(videoRes.data)
            const commentRes = await axios.get(`http://localhost:5050/api/comments/${id}`)
            setComments(commentRes.data)
            await axios.patch(`http://localhost:5050/api/videos/${id}/view`)
        } 
        // Error handling
        catch (err) {
            console.error(err)
            setError("Failed to load video or comments")
        }
        // finally block to set loading to false
        finally {
            setLoading(false)
        }
      } 
    fetchData()
},[id])

// getting token from local storage
const token = localStorage.getItem("token")
// function to handle comment update
const handleUpdateComment = async (commentId, text) => {
    if(!text) return
    const res = await axios.put(
        `http://localhost:5050/api/comments/${commentId}`,
        {text},
        {headers: {Authorization: `Bearer ${token}`}}
    )    
    setComments(prev => prev.map(c => c._id === commentId ? res.data : c))
    }
// function to handle comment deletion
    const handleDeleteComment = async (commentId) => {
    await axios.delete(
        `http://localhost:5050/api/comments/${commentId}`,
        {headers: {Authorization: `Bearer ${token}`}}
    )    
    setComments(prev => prev.filter(c => c._id !== commentId))
    }
// function to handle adding new comment
const handleAddComment = async () => {
    // if no token or empty comment, return
    if(!token) return alert ("Login is required to comment")
    if(!newComment.trim()) return
    // API call
    try {    
    const res = await axios.post(
        `http://localhost:5050/api/comments/${id}`,
        {text: newComment},
        {headers: {Authorization: `Bearer ${token}`}}
    )    
    // updating comments state
    setComments(prev => [...prev, res.data])
    setNewComment("")
    }
    // Error handling
    catch(err){
        console.error(err)
        setError(err?.response?.data?.message || "Failed to post comment")
    }
}
// function to handle liking the video
const handleLike = async() => {
    if(!token) return alert ("login is required to like this video")
        // API call
        try{
            const res = await axios.post(
                `http://localhost:5050/api/videos/${id}/like`,
                {},
                {headers: {Authorization: `Bearer ${token}`}}
            )
            setVideo(res.data)
        } 
        // Error handling
        catch (err) {
            setError(err?.response?.data?.message || "Failed to like")
        }
    }
// function to handle disliking the video    
const handleDislike = async() => {
    if(!token) return alert ("login is required to dislike this video")
        /// API call
        try{
            const res = await axios.post(
                `http://localhost:5050/api/videos/${id}/dislike`,
                {},
                {headers: {Authorization: `Bearer ${token}`}}
            )
            setVideo(res.data)
        } 
        // Error handling
        catch (err) {
            setError(err?.response?.data?.message || "Failed to dislike")
        }
}     
// conditional rendering based on loading, error, and video state
    if(loading) return <p>Loading Video...</p>
    if(error) return <p style={{color: 'red'}}>{error}</p>
    if(!video) return <p>Loading...</p>
// UI part of the VideoPage component  
    return (
    <div className='video-page'>
        {/* Displaying video details */}
        <video className='video-player' controls width='100%' src={video.videoUrl || ""} />
        <div className='video-details'>
        <h2>{video.title}</h2>
        <p>{video.description}</p>
        <p>{video.views} views</p>
        {/* Displaying channel details if available */}
        {video.channel && (
        <p>Channel: <Link to={`/channel/${video.channel.channelId}`}>{video.channel.channelName}</Link></p>
        )}
        
        {/* Like and Dislike buttons */}
        <div className='action-buttons'>
            <button onClick={handleLike}>Like ({video.likes || 0})</button>
            <button onClick={handleDislike}>Dislike ({video.dislikes || 0})</button>
        </div>
        </div>
        {/* Comments Section */}
        <div className='comments-section'>
        <h3>Comments</h3> 
        <div className='comment-form'>
            <input type="text" value={newComment} onChange={(e) => setNewComment(e.target.value)} placeholder='Add a comment'/>
            <button onClick={handleAddComment}>Post</button>
        </div>
            {error && <p style={{ color: 'red'}}>{error}</p>}
        
        {/* Displaying list of comments */}
        <ul>
            {/* Mapping through comments and displaying each comment */}
            {comments.map((c) => (
                <li key={c._id} className='comment'>
                    <strong>{c.username || 'User'}</strong>:{c.text}
                    {String(c.userId) === String(user?.userId) && (
                <div className='action-buttons'>
                {/* Edit and Delete buttons for comment owner */}
                    <button onClick={() => handleUpdateComment(c._id, prompt("Edit comment:", c.text))}>Edit</button>
                    <button onClick={() => handleDeleteComment(c._id)}>Delete</button>        
                </div>
                )}
                 </li>
            ))}
        </ul>
        </div>
    </div>
  )
}
// exporting the component by default method
export default VideoPage