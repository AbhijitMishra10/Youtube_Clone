// Importing necessary modules
import React, { useState } from 'react'
import axios from 'axios'
// Uploading video component
function UploadVideo({channelId, onUploaded}) {
    // state variables
    const[form, setForm] = useState({
        title: "",
        thumbnailUrl: "https://placehold.co/300x200",
        videoUrl: "",
        category: "General"
    })
    const[error, setError] = useState("") // to manage error state
    const[loading,setLoading] = useState(false) // to manage loading state
    const[success, setSuccess] = useState("") // to manage success state
    // function to handle form submission
    const handleSubmit = async(e) => {
        e.preventDefault()
        setError("")
        setSuccess("")
        setLoading(true)
        // getting token from local storage
        const token = localStorage.getItem("token")
        if(!token) {
            setLoading(false)
            return setError("Login is required to upload a video")
        }
        // API call
        try {
            await axios.post(
                "http://localhost:5050/api/videos",
                {
                    videoId: `vid${Date.now()}`,
                    ...form,
                    channelId
                },
                {headers: {Authorization: `Bearer ${token}`}}
            )
            // on successful upload
            setSuccess("Video uploaded successfully")
            setForm({title: "", thumbnailUrl: "", videoUrl: "", category: "General"})
            if(typeof onUploaded === 'function') onUploaded()
        } 
        // Error handling
        catch (err) {
            console.error(err)
            setError(err?.response?.data?.message || "Failed to upload video")
        } 
        // finally block to set loading to false
        finally {
            setLoading(false)
        }
    }
//UI part of the upload video page
  return (
    <div>
        {/* Form to upload new video */}
        <h2>Add New Videos</h2>
        <form onSubmit={handleSubmit} className='upload-form'>
        {/* Input fields for video details */}
        <input placeholder='Title' value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} required/>
        <input placeholder='Thumbnail URL' value={form.thumbnailUrl} onChange={(e) => setForm({...form, thumbnailUrl: e.target.value})} required/>
        <input placeholder='Video URL' value={form.videoUrl} onChange={(e) => setForm({...form, videoUrl: e.target.value})} required/>
        <input placeholder='Category' value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} required/>
        {/* Submit button */}
        <button type='submit' disabled={loading}>{loading ? "Uploading.." : "Upload"}</button>
        </form>
        {/* Display error or success message if any */}
        {error && <p style={{color: 'red'}}>{error}</p>}
        {/* Success message */}
        {success && <p style={{color: 'green'}}>{success}</p>}
    </div>
  )
}
// exporting the component by default method
export default UploadVideo