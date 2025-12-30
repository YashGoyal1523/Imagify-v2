import { createContext } from "react";
import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const AppContext = createContext()

const AppContextProvider=(props)=>{

    // Application state
    const [user,setUser]=useState(null) // Current logged-in user
    const [showLogin,setShowLogin]=useState(false) // Login modal visibility
    const [token,setToken]=useState(localStorage.getItem('token')) // Authentication token
    const [credit,setCredit]=useState(false) // User's credit balance

    // Backend API URL from environment variables
    const backendUrl=import.meta.env.VITE_BACKEND_URL

    const navigate=useNavigate()


    // Fetch user credits and data from backend
    const localCreditsData=async()=>{
        try{
            const {data} = await axios.get(backendUrl+'/api/user/credits',{headers:{token:token}})

            if(data.success){
                setCredit(data.credits)
                setUser(data.user)
            }
            else{
                toast.error(data.message)
            }
        }
        catch(e){
            console.log(e)
            toast.error(e.message)
        }
    }

    // Fetch credits when token changes (on login)
    useEffect(()=>{
        if(token){
            localCreditsData()
        }
    },[token])

    // Logout function: Clear token and user data
    const logout=()=>{
        localStorage.removeItem('token')
        setToken('')
        setUser(null)
        navigate('/')
        toast.success("Logged out successfully")
    }

    // AI Feature: Generate image using AI (Clipdrop API)
    // Calls the backend endpoint that uses AI to convert text prompts into images
    const generateImage=async(prompt)=>{
        try{
            const {data}=await axios.post(backendUrl+'/api/image/generate-image',{prompt},{headers:{token:token}})
            if(data.success){
                localCreditsData()
                return data.resultImage
            }
            else{
                toast.error(data.message)
                if(data.creditBalance===0){
                    navigate('/buy')
                }
            }
        }
        catch(e){
            toast.error(e.message)
        }
    }

    // AI Feature: Enhance prompt using Google Gemini AI
    // Calls the backend endpoint that uses Gemini AI to improve user prompts for better image generation
    const enhancePrompt=async(prompt)=>{
        try{
            const {data}=await axios.post(backendUrl+'/api/image/enhance-prompt',{prompt})
            if(data.success){
                return data.enhancedPrompt
            }
            else{
                toast.error(data.message)
                return null
            }
        }
        catch(e){
            toast.error(e.message || "Failed to enhance prompt")
            return null
        }
    }


    const value={
        user,setUser,
        showLogin,setShowLogin,
        backendUrl,
        token,setToken,
        credit,setCredit,
        localCreditsData,
        logout,
        generateImage,
        enhancePrompt,
        
    }


    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider