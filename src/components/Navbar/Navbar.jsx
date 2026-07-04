import React from "react";

const Navbar = () => {
  return (
    <nav className="w-full bg-[#11161B]  fixed top-0 left-0 z-50 text-white px-6 py-4 flex items-center justify-between font-sans">
      {/* LEFT: Logo Area */}
      <div className="flex items-center space-x-3 cursor-pointer select-none">
        {/* Gradient Icon */}
        <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-[#122A25] to-[#091E1A] border border-gray-800/40 flex items-center justify-center relative shadow-inner overflow-hidden group">
          {/* Left upward pillar */}
          <div className="absolute left-2.5 bottom-2.5 w-1.5 h-5 bg-linear-to-t from-[#60EFFF] to-[#B2FF86] rounded-full transform -skew-x-12"></div>

          {/* Middle dipping chevron forming the M */}
          <div className="absolute left-1/2 top-3 w-1.5 h-3.5 bg-[#EFFF86] rounded-full transform -translate-x-1/2 rotate-45 origin-top-left"></div>

          {/* Right upward pillar */}
          <div className="absolute right-2.5 bottom-2.5 w-1.5 h-5 bg-linear-to-t from-[#B2FF86] to-[#EFFF86] rounded-full transform skew-x-12"></div>

          {/* Ambient backing glow */}
          <div className="absolute inset-0 bg-radial from-[#60EFFF]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Logo Text */}
        <span className="text-2xl font-bold tracking-wide text-white flex items-baseline">
          MHMunna<span className="text-[#B2FF86] text-xl ml-0.5">.</span>
        </span>
      </div>

      {/* MIDDLE: Pill-shaped Navigation Menu (Flat Links) */}
      <div className="hidden md:flex items-center bg-[#192027] bg-opacity-80 px-6 py-2.5 rounded-full border border-gray-800/30 shadow-inner space-x-8 text-sm font-medium">
        <a
          href="#home"
          className="text-[#3BE5C2] transition-colors duration-200"
        >
          Home
        </a>
        <a
          href="#about"
          className="text-gray-300 hover:text-white transition-colors duration-200"
        >
          About Us
        </a>
        <a
          href="#services"
          className="text-gray-300 hover:text-white transition-colors duration-200"
        >
          Services
        </a>
        <a
          href="#blog"
          className="text-gray-300 hover:text-white transition-colors duration-200"
        >
          Blog
        </a>
        <a
          href="#pages"
          className="text-gray-300 hover:text-white transition-colors duration-200"
        >
          Pages
        </a>
        <a
          href="#contact"
          className="text-gray-300 hover:text-white transition-colors duration-200"
        >
          Contact Us
        </a>
      </div>

      {/* RIGHT: CTA Button */}
      <div className="flex items-center">
        <button className="bg-linear-to-r from-orange-400 via-orange-500 to-orange-600 text-white  font-bold text-sm px-6 py-2.5 rounded-full shadow-lg hover:brightness-110 active:scale-95 transition-all duration-200">
          Download CV
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
