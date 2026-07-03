import React from 'react'

const Navbar = () => {
  return (
    <nav className="w-full bg-[#11161B]  text-white px-6 py-4 flex items-center justify-between font-sans">
      
      {/* LEFT: Logo Area */}
      <div className="flex items-center space-x-3 cursor-pointer select-none">
        {/* Gradient Icon */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#60EFFF] via-[#B2FF86] to-[#EFFF86] flex items-center justify-center relative">
          {/* Inner abstract pattern matching the Pixion logo */}
          <div className="grid grid-cols-2 gap-1 w-5 h-5 transform rotate-45">
            <div className="w-2 h-2 rounded-full bg-[#091E1A]"></div>
            <div className="w-2 h-2 rounded-full bg-[#091E1A]"></div>
            <div className="w-2 h-2 rounded-full bg-[#091E1A]"></div>
            <div className="w-2 h-2 rounded-full bg-[#091E1A]"></div>
          </div>
          {/* Tiny floating dot above the logo */}
          <div className="absolute -top-2 right-1 w-2 h-2 rounded-full bg-[#B2FF86]"></div>
        </div>
        
        {/* Logo Text */}
        <span className="text-2xl font-bold tracking-wide text-white flex items-baseline">
          MHMunna<span className="text-[#B2FF86] text-xl ml-0.5">.</span>
        </span>
      </div>

      {/* MIDDLE: Pill-shaped Navigation Menu (Flat Links) */}
      <div className="hidden md:flex items-center bg-[#192027] bg-opacity-80 px-6 py-2.5 rounded-full border border-gray-800/30 shadow-inner space-x-8 text-sm font-medium">
        <a href="#home" className="text-[#3BE5C2] transition-colors duration-200">Home</a>
        <a href="#about" className="text-gray-300 hover:text-white transition-colors duration-200">About Us</a>
        <a href="#services" className="text-gray-300 hover:text-white transition-colors duration-200">Services</a>
        <a href="#blog" className="text-gray-300 hover:text-white transition-colors duration-200">Blog</a>
        <a href="#pages" className="text-gray-300 hover:text-white transition-colors duration-200">Pages</a>
        <a href="#contact" className="text-gray-300 hover:text-white transition-colors duration-200">Contact Us</a>
      </div>

      {/* RIGHT: CTA Button */}
      <div className="flex items-center">
        <button className="bg-linear-to-r from-orange-400 via-orange-500 to-orange-600 text-white  font-bold text-sm px-6 py-2.5 rounded-full shadow-lg hover:brightness-110 active:scale-95 transition-all duration-200">
          Download CV
        </button>
      </div>

    </nav>
  );
}

export default Navbar