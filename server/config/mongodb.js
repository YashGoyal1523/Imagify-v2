import mongoose from "mongoose";

// Database connection function
const connectDB= async ()=>{
    // Event listener: Log when database connection is established
    mongoose.connection.on('connected',()=>{
        console.log('Database Connected')
    })

    // Connect to MongoDB database (imagify collection)
    await mongoose.connect(`${process.env.MONGODB_URI}/imagify`)
}

export default connectDB