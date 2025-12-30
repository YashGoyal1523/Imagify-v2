import React, { useContext } from 'react'
import { assets, plans } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

// BuyCredit page: Display pricing plans and handle credit purchases
const BuyCredit = () => { 

  const {user,backendUrl,localCreditsData,token,setShowLogin} = useContext(AppContext)

  // Handle credit purchase
  const payment=async(credits)=>{
    try{
      // Check if user is logged in
      if(!user){
        setShowLogin(true)
        return
     }
     // Process payment and add credits
     const {data}=await axios.post(backendUrl+'/api/user/pay',{credits},{headers:{token}})
     if(data.success){
        toast.success(data.message)
        localCreditsData() // Refresh credit balance
     }
    else{
      toast.error(data.message)
    }
    }
    catch(e){
      toast.error(e.message)
    }
  }

  return (
    <div className='min-h-[80vh] text-center pt-14 mb-10'>
      <button className='border border-gray-400 px-10 py-2 rounded-full mb-6'>Our Plans</button>
      <h1 className='text-center text-3xl font-medium mb-6 sm:mb-10 '>Choose the Plan</h1>

      {/* Display pricing plans */}
      <div className='flex flex-wrap justify-center gap-6 text-left'>
        {plans.map((item,index)=>(
          <div className='bg-white drop-shadow-sm border rounded-lg py-12 px-8 text-gray-600 hover:scale-105 transition-all duration-500' key={index}>
             <img width={40} src={assets.logo_icon} alt="" />
             <p className='mt-3 mb-1 font-semibold'>{item.id}</p>
             <p className='text-sm'>{item.desc}</p>
             <p className='mt-6'>
              <span className='text-3xl font-medium'>Rs.{item.price}</span>/ {item.credits} credits
              </p>
              {/* Purchase button */}
              <button onClick={()=>payment(item.credits)} className='w-full bg-gray-800 text-white mt-8 text-sm rounded-md py-2.5 min-w-52 cursor-pointer'>{user?'Purchase':'Get Started'}</button>
          </div>
        ))}
      </div>

    </div>
  )
}

export default BuyCredit