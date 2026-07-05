import React from 'react'
import { Link } from 'react-router';

const ProjectCard = ({ title, tags, bullets, githubUrl, projectUrl, imageUrl, isReversed }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
      
      {/* TEXT CONTENT COLUMN */}
      <div className={`lg:col-span-6 space-y-5 ${isReversed ? 'lg:order-last' : ''}`}>
        <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">{title}</h3>
        
        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, idx) => (
            <span key={idx} className="bg-[#1C242B] text-gray-400 text-xs px-3 py-1 rounded-full font-medium border border-gray-800/40">
              {tag}
            </span>
          ))}
        </div>

        {/* 3 Bullet Point Descriptions */}
        <ul className="space-y-2.5 text-gray-400 text-sm md:text-base font-light leading-relaxed list-disc pl-5 marker:text-[#F66F55]">
          {bullets.map((bullet, idx) => (
            <li key={idx}>{bullet}</li>
          ))}
        </ul>

        {/* Action Call to Actions */}
        <div className="flex items-center space-x-6 pt-2">
          <Link 
            to={githubUrl} 
            className="bg-[#F66F55] hover:bg-[#e05b41] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors duration-200 shadow-md shadow-[#F66F55]/10"
          >
            View Github
          </Link>
          <a 
            href={projectUrl} 
            className="inline-flex items-center space-x-1.5 text-white hover:text-[#F66F55] text-sm font-semibold transition-colors duration-200 group"
          >
            <span>View project</span>
            <svg className="w-4 h-4 transform transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
          </a>
        </div>
      </div>

      {/* MEDIA IMAGE COLUMN */}
      <div className={`lg:col-span-6 relative group order-first ${isReversed ? 'lg:order-first' : 'lg:order-none'}`}>
        <div className="absolute -inset-2 bg-gradient-to-tr from-[#1C242B] to-transparent border border-gray-800/60 rounded-xl pointer-events-none -z-10 translate-x-2 translate-y-2"></div>
        <div className="overflow-hidden rounded-xl border border-gray-800/80 bg-[#141A1F] aspect-[16/10] flex items-center justify-center shadow-2xl">
          <img 
            src={imageUrl} 
            alt={`${title} Preview`} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" 
          />
        </div>
      </div>

    </div>
  );
};

export default ProjectCard;