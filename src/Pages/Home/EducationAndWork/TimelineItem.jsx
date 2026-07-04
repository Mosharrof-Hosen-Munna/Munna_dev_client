import React from 'react';

{/* CHILD 1: Reusable row item for individual school or company entries */}
export const TimelineItem = ({ title, subtitle, duration }) => (
  <div className="flex items-center justify-between py-5 border-b border-gray-800/60 last:border-none group">
    <div className="space-y-1 pr-4">
      <h4 className="text-white font-semibold text-base md:text-lg group-hover:text-[#F66F55] transition-colors duration-200 ">
        {title}
      </h4>
      <p className="text-gray-400 text-xs md:text-sm font-light tracking-wide ">
        {subtitle}
      </p>
    </div>
    <span className="bg-[#F66F55] text-white font-semibold text-md px-3 py-1.5 rounded-full whitespace-nowrap shadow-sm shadow-[#F66F55]/10">
      {duration}
    </span>
  </div>
);

{/* CHILD 2: The wrapper card container that standardizes layout & handles standard SVGs */}
export const TimelineCard = ({ title, iconType, children }) => (
  <div className="bg-[#11161B]/80 backdrop-blur-md border border-emerald-900/30 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl space-y-8">
    {/* Card Header */}
    <div className="flex items-center space-x-4">
      <div className="w-12 h-12 rounded-full bg-[#F66F55] flex items-center justify-center text-white">
        {iconType === 'education' ? (
          /* Graduation Cap Icon */
          <svg className="w-6 h-6 fill-none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          </svg>
        ) : (
          /* Briefcase Icon */
          <svg className="w-5 h-5 fill-none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 .621-.504 1.125-1.125 1.125H4.875c-.621 0-1.125-.504-1.125-1.125v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.453.25-.718.25H16.5A1.5 1.5 0 0115 13h-6a1.5 1.5 0 01-1.5-1.5H3.75c-.265 0-.524-.085-.718-.25m16.5 0a2.18 2.18 0 01.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m0 0V4.012c0-.521-.395-.958-.915-.992a48.775 48.775 0 00-7.36 0c-.52.034-.915.471-.915.992v1.518M15 6.75H9" />
          </svg>
        )}
      </div>
      <h3 className="text-lg md:text-xl font-bold text-white tracking-wide">{title}</h3>
    </div>
    
    {/* Render the dynamically passed children layout rows inside */}
    <div className="divide-y divide-gray-800/60">
      {children}
    </div>
  </div>
);