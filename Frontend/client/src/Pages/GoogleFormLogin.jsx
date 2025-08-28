// Importing necessary modules
import React, { useContext } from 'react'
import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
// Google Form URL
const GOOGLE_FORM_URL = `https://forms.gle/1zJuxbVpicB3NbUdA`
//Login component
function GoogleFormLogin() {
  //Initial stage of the login page   
  const {login} = useContext(AuthContext)
  const[error, setError] = useState('')
  const[name, setName] = useState('')
  const navigate = useNavigate() //storing the hook in a variable
  // Function to open Google Form in a new tab
  const openForm = () => {
    window.open(GOOGLE_FORM_URL, '_blank', 'noopener,noreferrer')
  }
  // Function to handle redirection to the app after form submission
  const redirectToApp = (e) => {
    e.preventDefault()
    setError("")
    if(!name.trim()) {
        setError('Please enter your name after submitting the form')
        return
    }
    // Simulating login after form submission
    login({
      username: name.trim(),
      userId: 'google-form-user',
      token: null,
      isFormLogin: true
    })
    // Redirecting to home page
    navigate("/") 
}
  //UI part of the login page   
  return (
    <div className='auth-container'>
    <div className='auth-box'>
        {/* Heading of the Google Form login page */}
      <h2>Sign In via Google Form</h2>
      <div style={{marginBottom: 12}}>
        <button type='button' onClick={openForm}>Open Google Form</button>
      </div>
      {/* Form to enter name after submitting the Google Form */}
      <form onSubmit={redirectToApp}>
        <input type="text" placeholder='Enter your name(same as in the form)' value={name} onChange={(e) => setName(e.target.value)} required/>
        <button type='submit' >Continue to App</button>
    </form>
    {/* Display error message if any */}
    {error && <p style={{color: 'red'}}>{error}</p>}
    </div>
    </div>
  )
}
// exporting the component by default method
export default GoogleFormLogin