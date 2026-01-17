import React from 'react'
import { assets } from '../assets/assets'

const Navbar = ({setToken}) => {
  const handleLogout = () => {
    setToken("")
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 
                    bg-white border-b border-neutral-200 shadow-sm">
      
      <div className="flex items-center justify-between 
                      px-6 sm:px-8 lg:px-12 
                      py-6 sm:py-8 lg:py-10">
        
        {/* Logo + Title */}
        <div className="flex items-center gap-4 sm:gap-6">
          <img 
            src={assets.logo} 
            alt="Logo" 
            className="h-12 sm:h-16 lg:h-20 w-auto object-contain"
          />
          <h1 className="text-2xl sm:text-3xl lg:text-4xl 
                         font-semibold text-neutral-900">
            Admin Panel
          </h1>
        </div>

        {/* Logout Button (1.5x) */}
        <button
          onClick={handleLogout}
          className="px-6 sm:px-7 lg:px-8 
                     py-3 sm:py-3.5 lg:py-4
                     rounded-xl 
                     bg-neutral-900 text-white 
                     text-base sm:text-lg lg:text-xl
                     font-medium 
                     hover:bg-neutral-800 transition cursor-pointer"
        >
          Logout
        </button>
      </div>
    </nav>
  )
}

export default Navbar
