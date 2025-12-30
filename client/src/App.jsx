import React, { useContext } from 'react'
import {Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import BuyCredit from './pages/BuyCredit'
import Result from './pages/Result'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Login from './components/Login'
import { AppContext } from './context/AppContext'
import { ToastContainer} from 'react-toastify';
  

// Main App component: Handles routing and layout
const App = () => {

  const {showLogin}=useContext(AppContext)

  return (
    <div className='px-4 sm:px-10 md:px-14 lg:px-28 min-h-screen bg-gradient-to-b from-teal-50 to-orange-50'>
      <ToastContainer position='bottom-right'/> {/* Toast notifications */}
     <Navbar/> {/* Navigation bar */}
     {showLogin && <Login/> } {/* Login modal (conditional) */}
      <Routes>
      <Route path='/' element={<Home/>}/> {/* Home page */}
      <Route path='/result' element={<Result/>}/> {/* Image generation page */}
      <Route path='/buy' element={<BuyCredit/>}/> {/* Credit purchase page */}
      </Routes> 
      <Footer/> {/* Footer component */}
    </div>
  )
}

export default App