import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import userRouter from './routes/userRoutes.js'
import imageRouter from './routes/imageRoutes.js'

// Initialize Express app
const app=express()

// Middleware: Parse JSON request bodies
app.use(express.json())
// Middleware: Enable CORS for cross-origin requests
app.use(cors())

// Connect to MongoDB database
await connectDB()

// Routes: User-related endpoints (auth, credits, payment)
app.use('/api/user',userRouter)
// Routes: Image-related endpoints (generation, enhancement)
app.use('/api/image',imageRouter)

// Health check endpoint
app.get('/',(req,res)=> res.send('api working'))

// Start server on specified port (default: 4000)
const PORT=process.env.PORT||4000

app.listen(PORT,()=>{
    console.log('Server is running on port ' + PORT)
})