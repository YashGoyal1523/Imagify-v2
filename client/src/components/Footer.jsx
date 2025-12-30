import React from 'react'
import { assets } from '../assets/assets'

// Footer component: Site footer with logo, copyright, and social links
const Footer = () => {
  return (
    <div className='flex items-center justify-between gap-4 py-3 mt-20'>
        <img src={assets.logo} alt="" width={150} />
        <p className='flex-1 border-l border-gray-400 pl-4 text-sm text-gray-500 max-sm:hidden'>Copyright @YashGoyal | All rights reserved.</p>
        {/* Social media icons */}
        <div className='flex gap-2.5'>
            <img src={assets.facebook_icon} alt="" width={35}/>
            <img src={assets.twitter_icon} alt="" width={35}/>
            <img src={assets.instagram_icon} alt="" width={35}/>
        </div>
    </div>
  )
}

export default Footer