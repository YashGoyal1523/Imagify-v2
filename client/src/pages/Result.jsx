import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const Result = () => {

  // Component state
  const [image,setImage]=useState(assets.sample_img_1) // Generated image
  const [isImageLoaded,setIsImageLoaded] = useState(false) // Image generation status
  const [loading,setLoading] =useState(false) // Loading state for generation
  const [input,setInput]=useState('') // User input prompt
  // AI Feature: State management for prompt enhancement using Gemini AI
  const [enhancing,setEnhancing] = useState(false) // Enhancement in progress
  const [enhancedPrompt,setEnhancedPrompt] = useState(null) // AI-enhanced prompt
  const [originalPrompt,setOriginalPrompt] = useState(null) // Original user prompt
  const [showEnhancement,setShowEnhancement] = useState(false) // Show enhancement card

  // AI Feature: Get AI functions from context (image generation and prompt enhancement)
  const {generateImage, enhancePrompt} = useContext(AppContext)
  
  // AI Feature: Handle image generation using AI (Clipdrop API)
  // Submits the prompt to generate an AI-created image
  const onSubmitHandler= async (e)=>{
      e.preventDefault()
      setLoading(true)
      if(input){
        const image= await generateImage(input)
        if(image){
          setIsImageLoaded(true)
          setImage(image)
          setInput('')
          setShowEnhancement(false)
          setEnhancedPrompt(null)
          setOriginalPrompt(null)
        }
      }
      setLoading(false)
  }

  // AI Feature: Handle prompt enhancement using Google Gemini AI
  // Calls the AI service to improve the user's prompt for better image generation results
  const handleEnhancePrompt = async () => {
    if(!input.trim()){
      return
    }
    setEnhancing(true)
    setOriginalPrompt(input)
    const enhanced = await enhancePrompt(input)
    if(enhanced){
      setEnhancedPrompt(enhanced)
      setShowEnhancement(true)
    }
    setEnhancing(false)
  }

  // Use AI-enhanced prompt for generation
  const handleUseEnhanced = () => {
    if(enhancedPrompt){
      setInput(enhancedPrompt)
      setShowEnhancement(false)
      setEnhancedPrompt(null)
      setOriginalPrompt(null)
    }
  }

  // Keep original prompt and dismiss enhancement card
  const handleKeepOriginal = () => {
    setShowEnhancement(false)
    setEnhancedPrompt(null)
    setOriginalPrompt(null)
  }


  return (
    <form onSubmit={onSubmitHandler} className="flex flex-col min-h-[90vh] justify-center items-center">
    {/* Display generated image */}
    <div>
      <div className='relative'>
        <img className='max-w-xs rounded' src={image} alt="" />
        {/* Loading progress bar */}
        <span className={`absolute bottom-0 left-0 h-1 bg-blue-500 ${loading?'w-full transition-all duration-[10s]' : 'w-0'}`}/>
      </div>
      <p className={!loading?'hidden':''}>Loading...</p>
    </div>

    {/* Input form (shown when no image generated) */}
    {!isImageLoaded && 
    <div className='flex flex-col w-full max-w-xl mt-12 gap-4'>
      {/* Prompt input and generate button */}
      <div className='flex w-full bg-neutral-500 text-white text-sm p-0.5 rounded-full'>
        <input 
          onChange={(e)=>{
            setInput(e.target.value)
            // Hide enhancement card if user modifies input
            if(showEnhancement && e.target.value !== enhancedPrompt && e.target.value !== originalPrompt){
              setShowEnhancement(false)
              setEnhancedPrompt(null)
              setOriginalPrompt(null)
            }
          }} 
          value={input} 
          className='flex-1 bg-transparent outline-none ml-8 max-sm:w-20 placeholder-color' 
          type="text" 
          placeholder='Describe what you want to generate'
        />
        <button className='bg-zinc-900 px-10 sm:px-16 py-3 rounded-full cursor-pointer' type='submit' disabled={loading}>Generate</button>
      </div>
      
      {/* AI Feature: Button to trigger prompt enhancement using Gemini AI */}
      {!showEnhancement && (
        <button 
          onClick={handleEnhancePrompt} 
          disabled={enhancing || !input.trim() || loading}
          className={`
            self-end 
            relative
            overflow-hidden
            px-5 py-2.5 
            rounded-full 
            font-medium
            text-sm
            transition-all duration-300
            disabled:opacity-50 
            disabled:cursor-not-allowed 
            flex items-center gap-2
            ${enhancing 
              ? 'bg-gradient-to-r from-purple-400 to-pink-400 text-white shadow-lg shadow-purple-300/50' 
              : 'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 hover:scale-105 hover:shadow-xl hover:shadow-purple-400/50 active:scale-95'
            }
          `}
          type='button'
        >
          {enhancing ? (
            <>
              <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Enhancing with AI...</span>
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span>✨ Enhance with AI</span>
            </>
          )}
          {!enhancing && (
            <span className="absolute inset-0 bg-white opacity-0 hover:opacity-20 transition-opacity duration-300 rounded-full"></span>
          )}
        </button>
      )}

      {/* AI Feature: Display AI-enhanced prompt from Gemini AI */}
      {/* Shows comparison between original and AI-enhanced prompts */}
      {showEnhancement && enhancedPrompt && (
        <div className='bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4 shadow-lg animate-fade-in'>
          <div className='flex items-center gap-2 mb-3'>
            <span className='text-lg'>✨</span>
            <h3 className='text-sm font-semibold text-gray-800'>AI Enhanced Prompt</h3>
          </div>
          
          <div className='space-y-3'>
            <div>
              <p className='text-xs text-gray-500 mb-1'>Original:</p>
              <p className='text-sm text-gray-700 bg-white p-2 rounded border border-gray-200'>{originalPrompt}</p>
            </div>
            
            <div>
              <p className='text-xs text-gray-500 mb-1'>Enhanced:</p>
              <p className='text-sm text-gray-800 bg-white p-2 rounded border border-blue-300'>{enhancedPrompt}</p>
            </div>
          </div>

          <div className='flex gap-2 mt-4'>
            <button
              onClick={handleUseEnhanced}
              className='flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs py-2 px-4 rounded-lg transition-colors font-medium'
              type='button'
            >
              Use Enhanced ✨
            </button>
            <button
              onClick={handleKeepOriginal}
              className='flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs py-2 px-4 rounded-lg transition-colors font-medium'
              type='button'
            >
              Keep Original
            </button>
          </div>
        </div>
      )}
    </div>
      }
    {/* Action buttons after image generation */}
    {isImageLoaded&&
    <div className='flex gap-2 flex-wrap justify-center text-white text-sm p-0.5 mt-8 rounded-full'>
      <p onClick={()=>setIsImageLoaded(false)} className='bg-transparent border border-zinc-900 text-black px-8 py-3 rounded-full cursor-pointer'>Generate Another</p>
      <a href={image} download className='bg-zinc-900 px-10 py-3 rounded-full cursor-pointer'>Download</a>
    </div>
    }
    
    </form>
  )
}

export default Result