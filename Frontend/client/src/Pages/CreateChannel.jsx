// Importing necessary modules
import React, { useContext, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
// Uploading video component
function CreateChannel({channelId, onUploaded}) {
   // state variables
    const[form, setForm] = useState({
        channelId: "",
        channelName: "",
        description: "",
        banner: "https://placehold.co/800x200"
    })
    const[error, setError] = useState("") // to manage error state
    const navigate = useNavigate() // to navigate programmatically
    const token = localStorage.getItem("token") //getting token from local storage
    const{user, login} = useContext(AuthContext) // to get user info
    // function to handle form submission
    const handleSubmit = async(e) => {
        e.preventDefault()
        // resetting error
        setError("")
        // API call
        try {
            await axios.post(
                "http://localhost:5050/api/channels", form, 
                {headers: {Authorization: `Bearer ${token}`}
            })
            if(user) {
              login({...user, channelId: form.channelId})          
            }
            navigate(`/channel/${form.channelId}`)
        } 
        // Error handling
        catch (err) {
            console.error(err)
            setError(err?.response?.data?.message || "Failed to create channel")
        }
    }
// UI part of the create channel page    
  return (
    <div className='auth-container'>
    <div className='auth-box'>
        <h2>Create Channel</h2>
        {/* Form to create a new channel */}
        <form onSubmit={handleSubmit}>
        {/* Input fields for channel details */}
        <input placeholder='Channel Id' value={form.channelId} onChange={(e) => setForm({...form, channelId: e.target.value})} required/>
        <input placeholder='Channel Name' value={form.channelName} onChange={(e) => setForm({...form, channelName: e.target.value})} required/>
        <input placeholder='Description' value={form.description} onChange={(e) => setForm({...form, description: e.target.value})}/>
        <input placeholder='Banner URL' value={form.banner} onChange={(e) => setForm({...form, banner: e.target.value})}/>
        <button type='submit'>Create</button>
        </form>
        {/* Display error message if any */}
        {error && <p style={{color: 'red'}}>{error}</p>}
    </div>
    </div>
  )
}
// exporting the component by default method
export default CreateChannel