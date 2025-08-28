// Importing necessary libraries and components
import React, { useContext, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
// Header component
function Header() {
  const {user, logout} = useContext(AuthContext) // to get user info and logout function
  const[search, setSearch] = useState("") // to store search input
  const[sidebarOpen, setSidebarOpen] = useState(false) // to manage sidebar state
  const navigate = useNavigate() // to navigate programmatically
  const location = useLocation() // to get current location
// function to handle search
  const handleSearch = (e) => {
    e.preventDefault() // prevent default form submission
    if(!search.trim()) return // if search is empty, do nothing
    navigate(`/?search=${encodeURIComponent(search)}`) // navigate to search results page
  }
  // function to handle logout
  const handleLogout = () => {
    logout()
    // if on channel page, redirect to home
    if(location.pathname.startsWith('/channel')){
    navigate('/')
    }
  }
  // UI part of the header
  return (
    <>
      <nav>
        {/* Brand and Hamburger Menu */}
        <div style={{display: 'flex', alignItems: 'center', gap:'1rem'}}>
        <button className='hamburger' aria-label='Toggle sidebar' onClick={() => setSidebarOpen(v => !v)}>☰</button>
        <h1>
          <Link to='/'>Youtube Clone</Link>
        </h1>
        </div>
      {/* Search form */}  
        <form className='search-bar' onSubmit={handleSearch}>
        <input type="text" placeholder='Search videos...' value={search} onChange={(e) => setSearch(e.target.value)}/>
        <button type='submit'>Search</button>
        </form>
      {/* Navigation links */}
        {/* Conditional rendering based on user authentication status */}
        <div>
        {user ? ( 
          <>
          <p>Welcome, {user.username} </p>
          <button onClick={handleLogout}>Logout</button>
          {user?.channelId && (<Link to={`/channel/${user.channelId}`}>My Channel</Link>)}
          {!user?.channelId && (<Link to='/create-channel'>Create Channel</Link>)}
          </>
          ) : ( 
        <>  
        {/* Links for Google Form login and JWT login/signup */}
        <Link to='/google-login'>Sign In(Form)</Link> 
        <Link to='/login'>Sign In(JWT)</Link> 
        <Link to='/signup'>Signup</Link>
        </>
        )}
        <Link to='/'>Home</Link>
        </div>
    </nav>
    {/* Sidebar for categories, shown when sidebarOpen is true */}
    {sidebarOpen && (
      <aside className='sidebar'>
        <ul>
        <li><Link to='/?category=Tech'>Tech</Link></li> 
        <li><Link to='/?category=Music'>Music</Link></li> 
        <li><Link to='/?category=Sports'>Sports</Link></li> 
        </ul>
      </aside>
    )}
    </>
  )
}
// exporting the component by default method
export default Header