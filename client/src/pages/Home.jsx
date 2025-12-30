import React from 'react'
import Header from '../components/Header'
import Steps from '../components/Steps'
import Description from '../components/Description'
import Testimonials from '../components/Testimonials'
import GenerateBtn from '../components/GenerateBtn'

// Home page: Landing page with all main sections
const Home = () => {
  return (
    <div>
      <Header/> {/* Hero section with CTA */}
      <Steps/> {/* How it works section */}
      <Description/> {/* Feature description */}
      <Testimonials/> {/* User testimonials */}
      <GenerateBtn/> {/* Call-to-action button */}
    </div>
  )
}

export default Home