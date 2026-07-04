import React from 'react'
import aboutProfileImage from '../../../images/profile3.png'

const Aboutme = () => {
  return (
    <section className="w-full bg-[#11161B] text-white py-16 md:py-24 px-6 lg:px-16 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
        
        {/* LEFT COLUMN: Profile Image Container */}
        <div className="col-span-1 md:col-span-5 flex justify-center w-full">
          <div className="relative w-full max-w-[400px] aspect-[4/5] rounded-2xl overflow-hidden bg-gray-800 shadow-xl border border-gray-800/50">
            <img 
              src={aboutProfileImage}
              alt="Mosharrof Hosen Munna Profile" 
              className="w-full h-full object-cover pointer-events-none select-none"
            />
          </div>
        </div>

        {/* RIGHT COLUMN: Bio and Metrics */}
        <div className="col-span-1 md:col-span-7 flex flex-col space-y-6">
          
          {/* Subheading Badge Layout */}
          <div className="flex items-center space-x-2 text-[#F66F55]">
            <span className="w-2 h-2 rounded-full bg-[#F66F55] animate-pulse"></span>
            <span className="text-lg font-semibold tracking-wider uppercase">About Me</span>
          </div>

          {/* Core Value Statement Heading */}
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
           Turning Complex Problems Into Scalable Software
          </h2>

          {/* Descriptive Text Paragraph */}
          <p className="text-gray-400 text-sm font-semibold sm:text-base leading-relaxed font-light">
            Full-Stack Web Developer with 4+ years of hands-on experience in JavaScript and the MERN stack. Experienced in building scalable web applications using React.js, Node.js, Express.js, and MongoDB, PostgreSQL. Strong foundation in REST APIs, authentication, and responsive UI development, with a passion for writing clean, maintainable code and continuously learning new technologies.
          </p>

          {/* METRIC BOXES BLOCKS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            
            {/* Metric Box 1 */}
            <div className="flex items-center space-x-4 bg-[#1A2026] p-4 rounded-xl border border-gray-800/40">
              <div className="w-12 h-12 rounded-lg bg-[#F66F55]/10 flex items-center justify-center text-[#F66F55] shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">20+</h4>
                <p className="text-xs text-gray-400 font-medium">Completed Projects</p>
              </div>
            </div>

            {/* Metric Box 2 */}
            <div className="flex items-center space-x-4 bg-[#1A2026] p-4 rounded-xl border border-gray-800/40">
              <div className="w-12 h-12 rounded-lg bg-[#F66F55]/10 flex items-center justify-center text-[#F66F55] shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">4+</h4>
                <p className="text-xs text-gray-400 font-medium">Years of Hands-on Experience</p>
              </div>
            </div>

          </div>

          {/* FEATURES CHECKLIST GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 pt-2 text-sm text-gray-300">
            
            <div className="flex items-center space-x-2.5">
              <svg className="w-4 h-4 text-[#F66F55] shrink-0" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span>Full-Stack Web Development</span>
            </div>
            <div className="flex items-center space-x-2.5">
              <svg className="w-4 h-4 text-[#F66F55] shrink-0" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span>Database Designing</span>
            </div>
            <div className="flex items-center space-x-2.5">
              <svg className="w-4 h-4 text-[#F66F55] shrink-0" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span>The Logic & Product Focus</span>
            </div>
            <div className="flex items-center space-x-2.5">
              <svg className="w-4 h-4 text-[#F66F55] shrink-0" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span>The Systems Engineer</span>
            </div>
          </div>

          {/* ACTION BUTTON */}
          <div className="pt-4">
            <button className="bg-[#F66F55] hover:bg-[#e05b41] active:scale-95 text-white font-semibold text-sm px-8 py-3.5 rounded-sm transition-all duration-200 shadow-lg shadow-[#F66F55]/10">
              Download My CV
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Aboutme