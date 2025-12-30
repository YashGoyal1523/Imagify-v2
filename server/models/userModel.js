import mongoose from "mongoose"

// User schema definition
const userSchema=new mongoose.Schema({
    name:{type:String , required:true}, // User's full name
    email:{type:String,required:true , unique:true}, // Unique email address
    password:{type:String,required:true}, // Hashed password
    creditBalance:{type:Number,default:5} // Credits for image generation (default: 5)
})

// Create or retrieve user model
const userModel= mongoose.models.user || mongoose.model('user',userSchema)

export default userModel