import express from 'express'
import {registerUser,loginUser, userCredits,payment} from '../controllers/userController.js'
import userAuth from '../middlewares/auth.js'

const userRouter=express.Router()

// Public routes
userRouter.post('/register',registerUser) // User registration
userRouter.post('/login',loginUser) // User login

// Protected routes (require authentication)
userRouter.get('/credits',userAuth,userCredits) // Get user's credit balance
userRouter.post('/pay',userAuth,payment) // Purchase credits


export default userRouter

