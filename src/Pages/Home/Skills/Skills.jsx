import React, { useState } from "react";

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("FRONTEND");

  const categories = [
    "LANGUAGES",
    "FRONTEND",
    "BACKEND",
    "DATABASE",
    "TOOLS & OTHERS",
  ];

  const skillsData = {
  LANGUAGES: [
    { name: 'JavaScript', logo: '🟨' },
    { name: 'TypeScript', logo: '🟦' },
    { name: 'HTML5', logo: '🟧' },
    { name: 'CSS3', logo: '🎨' },
  ],
  FRONTEND: [
    { name: 'React.js', logo: '⚛️' },
    { name: 'Redux / Toolkit', logo: '🟣' },
    { name: 'React Redux', logo: '🔄' },
    { name: 'React Router', logo: '🔀' },
    { name: 'Tailwind CSS', logo: '🌊' },
    { name: 'Material UI', logo: '💎' },
    { name: 'DaisyUI', logo: '🌼' },
    { name: 'Bootstrap', logo: '💜' },
  ],
  BACKEND: [
    { name: 'Node.js', logo: '🟢' },
    { name: 'Express.js', logo: '🚂' },
    { name: 'REST APIs', logo: '⚡' },
    { name: 'GraphQL', logo: '🩷' },
    { name: 'Apollo GraphQL', logo: '🚀' },
    { name: 'Swagger.js', logo: '🦜' },
    { name: 'Moment.js', logo: '📅' },
  ],
  DATABASE: [
    { name: 'MongoDB', logo: '🍃' },
    { name: 'Mongoose ODM', logo: '🦅' },
    { name: 'Git & GitHub', logo: '🐙' }, 
  ],
  'TOOLS & OTHERS': [
    { name: 'VS Code', logo: '💻' },
    { name: 'Postman', logo: '📬' },
    { name: 'Firebase', logo: '🔥' },
    { name: 'Vercel', logo: '▲' },
    { name: 'Netlify', logo: '🌐' },
    { name: 'Heroku', logo: '💜' },
    { name: 'Figma', logo: '🎨' },
    { name: 'Jira', logo: '📊' },
    { name: 'Slack', logo: '💬' },
    { name: 'Web Dev Tools', logo: '🛠️' },
  ],
};

  return (
    <section className="w-full bg-[#0E1317] text-white py-16 md:py-24 px-6 lg:px-16 font-sans flex flex-col items-center">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-center space-y-10 md:space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto flex flex-col items-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white relative pb-3">
            My Skills & Expertise
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-[3px] bg-[#F66F55] rounded-full"></span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-light px-4">
            Mastering modern tools and frameworks to build scalable,
            high-performance web applications. Currently focused on the MERN
            stack ecosystem.
          </p>
        </div>

        <div className="bg-[#151C22] border  border-gray-800/60 p-1.5 rounded-full flex flex-wrap items-center justify-center gap-1 max-w-full overflow-x-auto shadow-inner no-scrollbar">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`text-[10px] sm:text-xs cursor-pointer  font-bold tracking-wider px-4 sm:px-6 py-2.5 rounded-full transition-all duration-300 whitespace-nowrap outline-none ${
                  isActive
                    ? "bg-[#F66F55] text-white shadow-lg shadow-[#F66F55]/20 scale-105"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
        <div className="w-full bg-[#1C242B] p-6 rounded-3xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 pt-4 justify-center justify-items-center">
          {skillsData[activeCategory].map((skill, index) => (
            <div
              key={index}
              className="w-full max-w-[220px] bg-[#141A1F] border border-gray-800/40 hover:border-[#F66F55]/30 rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group"
            >
              {/* Box frame for logo/icon */}
              <div className="w-14 h-14 rounded-xl bg-[#1C242B] border border-gray-800 flex items-center justify-center text-2xl transition-all duration-300 group-hover:bg-[#1C242B]/40 group-hover:border-[#F66F55]/20 shadow-inner">
                <span className="transform transition-transform duration-300 group-hover:scale-110">
                  {skill.logo}
                </span>
              </div>

              {/* Skill Label name */}
              <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-200 tracking-wide">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
