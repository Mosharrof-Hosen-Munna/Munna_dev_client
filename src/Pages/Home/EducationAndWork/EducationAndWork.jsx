import React from 'react';
import { TimelineCard, TimelineItem } from './TimelineItem';

const EducationAndWork = () => {
  const educationData = [
    { institution: 'Shanto Marium University of Creative Technology', degree: 'BSc in Computer Science and Engineering (CSE)', duration: '2026 - Current' },
    { institution: 'Pakundia Government College', degree: 'Higher Secondary Certificate (HSC)', duration: '2023 - 2024' },
    { institution: 'Pakundia Government High School', degree: 'Secondary School Certificate (SSC)', duration: '2021 - 2022' }
  ];

  const workData = [
    { title: 'Full Stack Web Developer (Intern)', Company: 'at Softfy Technologies ( Dhaka, Bangladesh ) ', duration: '2022 - 2022' },
  ];

  return (
    <section className="relative w-full bg-[#11161B] text-white py-16 md:py-24 px-6 lg:px-16 font-sans overflow-hidden">
      
      
      <div className="absolute inset-0 pointer-events-none flex justify-between px-12 md:px-24 opacity-5">
        <div className="w-[1px] h-full bg-white"></div>
        <div className="w-[1px] h-full bg-white hidden sm:block"></div>
        <div className="w-[1px] h-full bg-white hidden md:block"></div>
        <div className="w-[1px] h-full bg-white"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-12 md:space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 bg-[#122420] border border-emerald-900/40 px-3 py-1 rounded-full text-lg text-gray-300">
            <span className="w-2 h-2 rounded-full bg-[#F66F55] animate-pulse"></span>
            <span>Education & Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white max-w-2xl mx-auto leading-tight">
            Foundation and growth: my <br className="hidden sm:inline" />
            <span className="text-[#F66F55]">education & work</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* IEducation Card via clean composition element nested properties */}
          <TimelineCard title="Education" iconType="education">
            {educationData.map((item, index) => (
              <TimelineItem
                key={index}
                title={item.degree}
                subtitle={item.institution}
                duration={item.duration}
              />
            ))}
          </TimelineCard>

          {/* Work Experience Card passing identical item nodes inside */}
          <TimelineCard title="Work experience" iconType="work">
            {workData.map((item, index) => (
              <TimelineItem 
                key={index}
                title={item.title}
                subtitle={item.Company}
                duration={item.duration}
              />
            ))}
          </TimelineCard>

        </div>
      </div>
    </section>
  );
}

export default EducationAndWork;