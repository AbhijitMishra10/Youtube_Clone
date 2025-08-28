// importing necessary modules
import { createContext, useState } from "react";
// creating AuthContext
export const AuthContext = createContext()
// creating AuthProvider component
export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user")) || null
    ) // to store user info
// function to handle login
    const login = (userData) => {
        setUser(userData) // setting user data
        localStorage.setItem("user", JSON.stringify(userData))
        // storing token and channelId in local storage
        if(userData?.token) {
            localStorage.setItem("token", userData.token)
        } 
        // if no token, remove token from local storage
        else {
            localStorage.removeItem("token")
        }
        // if channelId exists, store it in local storage
        if(userData?.channelId) {
            localStorage.setItem("channelId", userData.channelId)
        }
    }
// function to handle logout
    const logout = () => {
        setUser(null) // resetting user data
        localStorage.removeItem("user") // removing user from local storage
        localStorage.removeItem("token") // removing token from local storage
        localStorage.removeItem("channelId") // removing channelId from local storage
    }
// returning the AuthContext provider with user, login and logout functions
    return(
        <AuthContext.Provider value={{user, login, logout}}> 
            {children}
        </AuthContext.Provider>
    )
}