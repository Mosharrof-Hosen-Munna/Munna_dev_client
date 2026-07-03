import React from 'react'
import heroImage from '../../../images/Munna-profile-photo.png'
// bg-[#11161B]
const Hero = () => {
  return (
    <section className="relative w-full bg-[#11161B] text-white min-h-[90vh] flex flex-col justify-between overflow-hidden font-sans select-none">
      
      {/* MAIN CONTENT CONTAINER */}
      <div className="max-w-7xl mx-auto w-full px-6 lg:px-16 flex-1 grid grid-cols-1 md:grid-cols-2 items-center pt-12 md:pt-0 gap-8">
        
        {/* LEFT COLUMN: Text & Actions */}
        <div className="z-10 space-y-4 md:space-y-6">
          {/* Greeting with Coral Dot */}
          <h3 className="text-4xl md:text-5xl font-bold flex items-center tracking-wide">
            Hello<span className="text-[#F66F55] ml-1">.</span>
          </h3>
          
          {/* Name with Leading Coral Accent Line */}
          <div className="flex items-center space-x-4">
            <div className="h-[2px] w-12 md:w-20 bg-[#F66F55] mt-2"></div>
            <h1 className="text-3xl md:text-4xl font-medium text-gray-300 tracking-wide">
              I'm <span className="text-white font-semibold">Mosharrof Hosen Munna</span>
            </h1>
          </div>
          
          {/* Main Title */}
          <h2 className="text-4xl sm:text-5xl lg:text-5xl font-bold tracking-tight text-white pb-4">
            Fullstack Web Developer
          </h2>
          
          {/* Call to Actions */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button className="bg-[#F66F55] hover:bg-[#e05b41] text-white px-8 py-3 font-semibold rounded-sm transition-colors duration-200">
             Github
            </button>
            <button className="border-2 border-[#F66F55] text-white hover:bg-[#F66F55]/10 px-8 py-3 font-semibold rounded-sm transition-colors duration-200">
              My resume
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Graphical Portrait Composition */}
        <div className="relative flex justify-center items-center h-[400px] md:h-[550px] w-full">
          
         

          {/* Abstract Chevron Shapes (< and >) */}
          {/* Left chevron */}
          <div className="absolute left-2 md:left-6 top-[25%] opacity-20 transform -rotate-12 scale-75 md:scale-100">
            <svg className="w-12 h-12 text-[#F66F55]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </div>
          {/* Right chevron */}
          <div className="absolute right-2 md:right-6 bottom-[20%] opacity-20 transform rotate-12 scale-75 md:scale-100">
            <svg className="w-12 h-12 text-[#F66F55]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>

          {/* Portrait Image Placeholder */}
          {/* Replace 'src' with your cutout image path (e.g., '/jensen.png') */}
          <div className="absolute bottom-0 h-full w-full flex items-end justify-center z-10 overflow-hidden">
            <img 
              src={heroImage}
              alt="Munna Portrait" 
              className="h-[90%] object-contain border-3 border-orange-500 max-w-[70%] md:max-w-none lect-none pointer-events-none rounded-full filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]" 
            />
          </div>
        </div>

      </div>

      {/* BOTTOM BAR: Tech Stack Banner */}
      <div className="w-full bg-[#151B22] mt-12  border-t border-gray-800/50 py-5 px-6  md:mt-0">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center sm:justify-between items-center gap-y-4 gap-x-8 lg:px-10 text-sm md:text-base font-semibold tracking-wider text-gray-500">
          <span className="hover:text-gray-300 transition-colors cursor-default">Javascript</span>
          <span className="hover:text-gray-300 transition-colors cursor-default">Typesript</span>
          <span className="hover:text-gray-300 transition-colors cursor-default">React</span>
          <span className="hover:text-gray-300 transition-colors cursor-default">Node.js</span>
          <span className="hover:text-gray-300 transition-colors cursor-default">Postgres</span>
          <span className="hover:text-gray-300 transition-colors cursor-default">MongoDB</span>
          <span className="hover:text-gray-300 transition-colors cursor-default">Prisma</span>
          <span className="hover:text-gray-300 transition-colors cursor-default">Github</span>
        </div>
      </div>

    </section>
  );
}

export default Hero