import React from 'react'

import heroImage from "../../../images/profile4.png";
const HeroImage = () => {
  return (
    <>
            <div className="relative flex justify-center items-center h-[400px] md:h-[550px] w-full">
              {/* Left chevron */}
              <div className="absolute left-2 md:left-6 top-[25%] opacity-20 transform -rotate-12 scale-75 md:scale-100">
                <svg
                  className="w-12 h-12 text-[#F66F55]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </div>
              {/* Right chevron */}
              <div className="absolute right-2 md:right-6 bottom-[20%] opacity-20 transform rotate-12 scale-75 md:scale-100">
                <svg
                  className="w-12 h-12 text-[#F66F55]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
    
              <div className="absolute bottom-0 h-full w-full flex items-end justify-center z-10 overflow-hidden">
                <img
                  src={heroImage}
                  alt="Munna Portrait"
                  className="h-[90%] object-contain border-3 border-orange-500 max-w-[100%] sm:max-w-full md:max-w-none lect-none pointer-events-none rounded-full sm:rounded-full filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
                />
              </div>
            </div>
          </>
  )
}

export default HeroImage