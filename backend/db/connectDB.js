import mongoose from "mongoose"
import dotenv from "dotenv"
dotenv.config()
const connectDB=async()=>{
    try {
        console.log("Attempting to connect to MongoDB...")
        console.log("MONGO_URI format check:", process.env.MONGO_URI ? "URI exists" : "URI is undefined")
        
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI environment variable is not set")
        }
        
        const conn=await mongoose.connect(process.env.MONGO_URI)
        console.log(`MongoDB connected successfully to ${conn.connection.host}`)
    } 
    catch (error) {
        console.log("=== MongoDB Connection Error Details ===")
        console.log("Error type:", error.name)
        console.log("Error message:", error.message)
        
        if (error.code === 8000) {
            console.log("This is an Atlas authentication error. Please check:")
            console.log("1. Username and password in your connection string")
            console.log("2. Database name in your connection string")
            console.log("3. IP whitelist in MongoDB Atlas")
            console.log("4. User permissions in MongoDB Atlas")
        }
        
        process.exit(1)    
    }
}

export default connectDB