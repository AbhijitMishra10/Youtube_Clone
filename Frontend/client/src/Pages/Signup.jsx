// importing necessary modules 
import React from 'react'
import { useState } from "react";
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
// Signup Component
function Signup() {
  //Initial State of the signup form   
  const[form, setForm] = useState({username: "", email: "", password: ""}) // to store form data
  const[error, setError] = useState("") // to store error messages
  const navigate = useNavigate() //storing the hook in a variable
  // Function to handle the signup page details  
  async function handleSubmit(e) {
    e.preventDefault()
    setError("")
    // API call
    try{
    await axios.post("http://localhost:5050/api/auth/signup", form)
    navigate("/login") //Routing to the login route
  }
  // Error handling
  catch (err) {
    console.error(err)
    setError(err?.response?.data?.message || "Signup failed, Please try again later")
  }
}
//UI side of the signup page   
  return (
    <div className='auth-container'>
    <div className='auth-box'>
      {/* Heading of the signup page */}
        <h2>Signup Page</h2>
        {/* Form to handle signup details */}
        <form onSubmit={handleSubmit}>
        <input type="text" placeholder='Username' onChange={(e) => setForm({...form, username: e.target.value})} required/>
        <input type="email" placeholder='Email' onChange={(e) => setForm({...form, email: e.target.value})} required/>
        <input type="password" placeholder='Password' onChange={(e) => setForm({...form, password: e.target.value})} required/>
        <button type='submit'>Register</button>
      </form> 
      {/* Display error message if any */}
      {error && <p style={{color: 'red'}}>{error}</p>}
    </div>
    </div>
  )
}
// Exporting by default method
export default Signup