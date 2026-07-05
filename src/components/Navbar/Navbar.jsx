import React, { useState, useEffect } from "react";
import { Link } from "react-router";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`w-full left-0 z-50 text-white px-6 py-4 flex items-center justify-between font-sans transition-all duration-300 ${
        isScrolled 
          ? "fixed top-0 bg-[#11161B]  shadow-lg border-b border-gray-900/50 py-3" 
          : " top-0 bg-[#11161B] border-b border-transparent"
      }`}
    >
      <div className="flex items-center space-x-3 cursor-pointer select-none">
        <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-[#122A25] to-[#091E1A] border border-gray-800/40 flex items-center justify-center relative shadow-inner overflow-hidden group">
          <div className="absolute left-2.5 bottom-2.5 w-1.5 h-5 bg-[#F66F55] rounded-full transform -skew-x-12"></div>
          <div className="absolute left-1/2 top-3 w-1.5 h-3.5 bg-white rounded-full transform -translate-x-1/2 rotate-45 origin-top-left"></div>
          <div className="absolute right-2.5 bottom-2.5 w-1.5 h-5 bg-[#F66F55] rounded-full transform skew-x-12"></div>
        </div>

        <span className="text-2xl font-bold tracking-wide text-white flex items-baseline">
          MHMunna<span className="text-[#F66F55] text-xl ml-0.5">.</span>
        </span>
      </div>

      <div className="hidden md:flex items-center bg-[#192027]/80 px-6 py-2.5 rounded-full border border-gray-800/30 shadow-inner space-x-8 text-sm font-medium backdrop-blur-xs">
        <Link to="/" className="text-[#F66F55] transition-colors duration-200">
          Home
        </Link>
        <Link to="/about" className="text-gray-300 hover:text-[#F66F55] transition-colors duration-200">
          About Us
        </Link>
        <Link to="/services" className="text-gray-300 hover:text-[#F66F55] transition-colors duration-200">
          Services
        </Link>
        <Link to="/blog" className="text-gray-300 hover:text-[#F66F55] transition-colors duration-200">
          Blog
        </Link>
        <Link to="/pages" className="text-gray-300 hover:text-[#F66F55] transition-colors duration-200">
          Pages
        </Link>
        <Link to="/contact" className="text-gray-300 hover:text-[#F66F55] transition-colors duration-200">
          Contact Us
        </Link>
      </div>

      <div className="flex items-center space-x-4">
        <button className="hidden sm:inline-block bg-[#F66F55] text-white font-bold text-sm px-6 py-2.5 rounded-full shadow-lg hover:bg-[#e05b41] active:scale-95 transition-all duration-200">
          Download CV
        </button>

        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-300 hover:text-white p-1 focus:outline-none z-50 relative"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      <div 
        className={`absolute top-full left-0 w-full bg-[#11161B] border-b border-gray-800 flex flex-col items-center py-6 space-y-4 md:hidden shadow-xl transition-all duration-300 ease-in-out origin-top ${
          isOpen 
            ? "opacity-100 translate-y-0 pointer-events-auto" 
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <Link onClick={() => setIsOpen(false)} to="/" className="text-[#F66F55] text-base font-medium">
          Home
        </Link>
        <Link onClick={() => setIsOpen(false)} to="/about" className="text-gray-300 hover:text-[#F66F55] text-base font-medium">
          About Us
        </Link>
        <Link onClick={() => setIsOpen(false)} to="/services" className="text-gray-300 hover:text-[#F66F55] text-base font-medium">
          Services
        </Link>
        <Link onClick={() => setIsOpen(false)} to="/blog" className="text-gray-300 hover:text-[#F66F55] text-base font-medium">
          Blog
        </Link>
        <Link onClick={() => setIsOpen(false)} to="/pages" className="text-gray-300 hover:text-[#F66F55] text-base font-medium">
          Pages
        </Link>
        <Link onClick={() => setIsOpen(false)} to="/contact" className="text-gray-300 hover:text-[#F66F55] text-base font-medium">
          Contact Us
        </Link>
        <button className="sm:hidden w-11/12 bg-[#F66F55] text-white font-bold text-sm py-2.5 rounded-full shadow-lg">
          Download CV
        </button>
      </div>
    </nav>
  );
};

export default Navbar;