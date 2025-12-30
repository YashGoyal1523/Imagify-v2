import axios from "axios"
import userModel from "../models/userModel.js"
import FormData from "form-data"
// AI Feature: Google Gemini AI library for prompt enhancement
import { GoogleGenerativeAI } from "@google/generative-ai"



// Generate image from text prompt using AI
 export const generateImage=async(req,res)=>{
    try{
        const {prompt} =req.body
        const userId=req.userId

        // Fetch user data to check credits
        const user=await userModel.findById(userId)

        // Validate user and prompt
        if(!user||!prompt){
            return res.json({success:false,message:"Missing details"})
        }

        // Check if user has sufficient credits
        if(user.creditBalance<=0){
            return res.json({success:false,message:"No credit balance",creditBalance:user.creditBalance})
        }

        // Prepare form data for API request
        const formData= new FormData()
        formData.append('prompt',prompt) 

        // AI Feature: Text-to-Image Generation using Clipdrop API
        // This external AI service converts text prompts into images using advanced AI models
        const {data}=await axios.post('https://clipdrop-api.co/text-to-image/v1',formData,{
            headers: {
                'x-api-key': process.env.CLIPDROP_API,
                },
                responseType:'arraybuffer'
        })

        // AI Feature: Convert AI-generated image buffer to base64 for frontend display
        const base64Image=Buffer.from(data,'binary').toString('base64')

        // AI Feature: Format the AI-generated image as data URL for rendering
        const resultImage=`data:image/png;base64,${base64Image}`

        // Deduct one credit after successful image generation
        await userModel.findByIdAndUpdate(user._id,{creditBalance:user.creditBalance-1})

        // Return generated image and updated credit balance
        res.json({success:true,message:"Image generated",creditBalance:user.creditBalance-1,resultImage})


    }
    catch(e){
        res.json({success:false,message:e.message})
    }
}

// AI Feature: Prompt Enhancement using Google Gemini AI
// This function uses Gemini AI to improve user prompts by adding details about style, composition, lighting, etc.
export const enhancePrompt=async(req,res)=>{
    try{
        const {prompt} =req.body

        if(!prompt){
            return res.json({success:false,message:"Prompt is required"})
        }

        // AI Feature: Initialize Google Gemini AI client
        // Using Gemini 3 Flash Preview model for fast prompt enhancement
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')
        const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

        // AI Feature: Create enhancement prompt for Gemini AI
        // This instructs the AI to improve the user's prompt with better details
        const enhancementPrompt = `You are an AI prompt enhancement expert. Your job is to improve image generation prompts by adding relevant details about style, composition, lighting, colors, and quality. Make the prompt more descriptive and specific while keeping it concise (max 100 words). Return ONLY the enhanced prompt, nothing else.

Enhance this image generation prompt: "${prompt}"`

        // AI Feature: Generate enhanced prompt using Gemini AI
        const result = await model.generateContent(enhancementPrompt)
        const response = await result.response
        const enhancedPrompt = response.text().trim()

        res.json({
            success: true,
            message: "Prompt enhanced successfully",
            enhancedPrompt: enhancedPrompt,
            originalPrompt: prompt
        })

    }
    catch(e){
        console.error("Error enhancing prompt:", e.message)
        res.json({success:false,message:e.message || "Failed to enhance prompt"})
    }
}