// Route protection component
import React, { useContext } from 'react'
// importing necessary modules
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
// RoutesProtection component to protect routes
function RoutesProtection({children}) { 
  const {user} = useContext(AuthContext)
  // if user exists -> allow, else redirect
    return user && user.token ? children : <Navigate to='/login' replace></Navigate>
}
// exporting the component
export default RoutesProtection