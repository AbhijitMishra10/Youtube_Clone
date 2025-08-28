// Importing necessary modules
import React, { useContext } from 'react'
import { useState } from "react";
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
//Login component
function Login() {
  //Initial stage of the login page   
  const[form, setForm] = useState({email: "", password: ""})
  const[error, setError] = useState('')
  const[loading, setLoading] = useState(false)
  const navigate = useNavigate() //storing the hook in a variable
  const {login} = useContext(AuthContext)
  //Function to handle the Login details and storing them in the local storage
  async function handleSubmit(e) {
    e.preventDefault()
    setError("")
    setLoading(true)
    // API call
    try{
    const res = await axios.post("http://localhost:5050/api/auth/login", form)    
    login({
      username: res.data.username,
      userId: res.data.userId,
      token: res.data.token
    }) // updating context
    localStorage.setItem("token", res.data.token) //storing token in local storage
  
   navigate("/") //Routing to the home route
  }
  // Error handling
  catch(err){
    setError(err?.response?.data?.message|| "Login failed, Please try again after sometime")
  }
  // finally block to set loading to false
  finally {
    setLoading(false)
  }
}
  //UI part of the login page   
  return (
    <div className='auth-container'>
    <div className='auth-box'>
      {/* Heading of the login page */}
        <h2>Login Page</h2>
        {/* Form to handle login details */}
        <form onSubmit={handleSubmit}>
        <input type="email" placeholder='Email' value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} required/>
        <input type="password" placeholder='Password' value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} required/>
        <button type='submit' disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
    </form>
    {/* Display error message if any */}
    {error && <p style={{color: 'red'}}>{error}</p>}
    </div>
    </div>
  )
}
// exporting the component by default method
export default Login