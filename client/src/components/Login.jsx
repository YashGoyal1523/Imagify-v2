import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

// Login component: Modal for user authentication (login/register)
const Login = () => {

    const [state,setState]=useState('Login') // Toggle between Login and Sign Up
    const {setShowLogin,backendUrl,setToken,setUser} =useContext(AppContext)

    // Form state
    const [name,setName]=useState("")
    const [password,setPassword]=useState("")
    const [email,setEmail]=useState("")

    // Handle form submission (login or register)
    const onSubmitHandler = async (e)=>{
        e.preventDefault()

        try{
            if(state==='Login'){
                // Login request
                const {data}=await axios.post(backendUrl+'/api/user/login',{email,password})

                if(data.success){
                    setToken(data.token)
                    setUser(data.user)
                    localStorage.setItem('token',data.token) // Store token in localStorage
                    setShowLogin(false)
                    toast.success(data.message)
                }
                else{
                    toast.error(data.message)
                }
            }
            else{
                // Registration request
                 const {data}=await axios.post(backendUrl+'/api/user/register',{name,email,password})

                if(data.success){
                    setToken(data.token)
                    setUser(data.user)
                    localStorage.setItem('token',data.token) // Store token in localStorage
                    setShowLogin(false)
                    toast.success(data.message)
                }
                else{
                    toast.error(data.message)
                }
            }
        }
        catch(e){
                    toast.error(e.message)

        }
    }

    // Prevent body scroll when modal is open
    useEffect(()=>{
        document.body.style.overflow='hidden';
        return ()=>{
            document.body.style.overflow='unset'
        }
    },[])

  return (
    <div className='fixed top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center'>
        <form onSubmit={onSubmitHandler} className='relative bg-white p-10 rounded-xl text-slate-500'>

            <h1 className='text-center text-2xl text-neutral-700 font-medium'>{state}</h1>
            {state==='Login'?<p className='text-sm text-center mt-1'>Welcome back! Please sign in to continue</p> : <p className='text-sm text-center mt-1'>Please sign up to continue</p>}

           {/* Name input (only for registration) */}
           {state!=='Login'&& <div className='border px-5 py-2 flex items-center gap-2 rounded-full mt-4'>
                <img width={21} src={assets.profile_icon} alt="" />
                <input onChange={(e)=>setName(e.target.value)} value={name} className='outline-none text-sm pl' type="text" placeholder='Full Name' required />
            </div>
            }

            {/* Email input */}
            <div className='border px-5.5 py-2 flex items-center gap-2 rounded-full mt-4'>
                <img  src={assets.email_icon} alt="" />
                <input onChange={(e)=>setEmail(e.target.value)} value={email} className='outline-none text-sm pl-0.5' type="email" placeholder='Email' required />
            </div>

            {/* Password input */}
            <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-4'>
                <img src={assets.lock_icon} alt="" />
                <input onChange={(e)=>setPassword(e.target.value)} value={password} className='outline-none text-sm pl-1' type="password" placeholder='Password' required />
            </div>

            {state==='Login'&&<p className='text-sm text-blue-600 my-4 cursor-pointer'>Forgot Password</p>}
            {/* Submit button */}
            <button className={`bg-blue-600 w-full text-white py-2 rounded-full cursor-pointer ${state!=='Login'? 'mt-7':''} `}>{state==='Login'?'Login':'Create Account'}</button>
            {/* Toggle between Login and Sign Up */}
            {state==='Login'?
            <p className='mt-5 text-center'>Dont have an account? <span onClick={()=>setState('Sign Up')} className='text-blue-600 cursor-pointer'>Sign up</span></p> 
                : 
            <p className='mt-5 text-center'>Already have an account? <span onClick={()=>setState('Login')} className='text-blue-600 cursor-pointer'>Login</span></p>
            }
            {/* Close button */}
            <img onClick={()=>setShowLogin(false)} className='absolute top-5 right-5 cursor-pointer' src={assets.cross_icon} alt="" />

        </form>
    </div>
  )
}

export default Login