import express from 'express'
// AI Feature: Import AI-powered image generation and prompt enhancement controllers
import { generateImage, enhancePrompt } from '../controllers/imageController.js'
import userAuth from '../middlewares/auth.js'


const imageRouter=express.Router()

// AI Feature: Route for text-to-image generation using Clipdrop API
// Requires authentication to track user credits
imageRouter.post('/generate-image',userAuth,generateImage)

// AI Feature: Route for prompt enhancement using Google Gemini AI
// Enhances user prompts to improve image generation quality
imageRouter.post('/enhance-prompt',enhancePrompt)

export default imageRouter