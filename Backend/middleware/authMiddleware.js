// Importing necessary modules
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
// Configuring dotenv to access environment variables
dotenv.config()
// Accessing the secret key from environment variables
const Key = process.env.ACCESS_TOKEN
// Authentication Middleware
const authMiddleware = (req,res,next) => {
    // Getting the token from the authorization header
    const authHeader = req.headers.authorization || req.headers.Authorization
    if(!authHeader || !authHeader.startsWith('Bearer')){
        return res.status(401).json({message: "Unauthorized"})
    }
    // Extracting the token from the header
    const token = authHeader.split(' ')[1]
    // Checking if token is present
    if(!token || token === 'null') return res.status(401).json({message: "Unauthorized"})
    // Verifying the token
    try{
        const payload = jwt.verify(token, Key)
        req.user = {id: payload.id}
        next()
    }
    // Error handling
    catch(err){
        return res.status(403).json({message: "Invalid Token"})
    }
}
// Exporting the middleware
export default authMiddleware 