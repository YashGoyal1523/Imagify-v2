import userModel from "../models/userModel.js";
import bcrypt from 'bcrypt'
import jwt from'jsonwebtoken'

// Register new user
 export const registerUser=async(req,res)=>{
    try{
        const {name,email,password}=req.body

        // Validate required fields
        if(!name||!email||!password){
            return res.json({success:false,message:"Missing Details"})
        }
        // Check if user already exists
        const existing = await userModel.findOne({ email });
        if (existing) {
      return res.json({ success: false, message: 'User already exists, please log in' });
    }
        
        // Hash password for security
        const salt=await bcrypt.genSalt(10)
        const hashedPassword=await bcrypt.hash(password,salt)

        // Create user data object
        const userData={
            name,
            email,
            password:hashedPassword
        }

        // Save new user to database
        const newUser=new userModel(userData)
        const user=await newUser.save()

        // Generate JWT token for authentication
        const token=jwt.sign({id:user._id},process.env.JWT_SECRET)

         res.json({success:true,message:"Registered succesfully",user:{name:user.name},token})

    }
    catch(e){
        console.log(error)
        res.json({success:false,message:e.message})
    }
}

// Login existing user
export const loginUser=async (req,res)=>{
    try{
        const {email,password}= req.body
        
        // Find user by email
        const user=await userModel.findOne({email})

        if(!user){
            return res.json({success:false,message:"User does not exist"})
        }

        // Verify password
        const isMatch=await bcrypt.compare(password,user.password)

        if(isMatch){
            // Generate JWT token on successful login
            const token=jwt.sign({id:user._id},process.env.JWT_SECRET)
            res.json({success:true,message:"Logged in successfully",user:{name:user.name},token})
        }
        else{
            return res.json({success:false,message:"Invalid Credentials"})
        }
        }
    catch(e){
        console.log(error)
        res.json({success:false,message:e.message})
    }
}

// Get user's credit balance
export const userCredits=async(req,res)=>{
    try{
        const userId=req.userId

        // Fetch user data
        const user=await userModel.findById(userId)

       return res.json({success:true,credits:user.creditBalance,user:{name:user.name}})

    }
    catch(e){
        console.log(e.message)
        res.json({success:false,message:e.message})
    }
}


// Purchase credits (payment processing)
export const payment=async (req,res)=>{
    try{
        const userId=req.userId
        const {credits}=req.body

        // Validate required fields
        if(!userId||!credits){
            return res.json({success:false,message:"Missing details"})
        }

        // Get current user data
         const userData=await userModel.findById(userId)

        // Calculate new credit balance
         const creditBalance=userData.creditBalance+credits

        // Update user's credit balance
         await userModel.findByIdAndUpdate(userId,{creditBalance})

        return res.json({success:true,message:'Credits Added'})

    }
    catch(e){
        console.log(e)
        res.json({success:false,message:e.message})
    }
}
