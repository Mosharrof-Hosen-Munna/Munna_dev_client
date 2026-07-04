import React from 'react';
import ProjectCard from './ProjectCard';
import smartFuryImage from '../../../images/smart-fury.png'


const Projects = () =>{
  const customProjects = [
    {
      title: 'Battleship',
      tags: ['HTML', 'CSS', 'Javascript', 'Node.js'],
      bullets: [
        'Used components of Javascript to implement basic complex data structures through grid mapping.',
        'Engineered a terminal and client state engine to display real-time ship layouts.',
        'Tracks where active fleets are targeted, accurately evaluating dynamic hits or misses.'
      ],
      githubUrl: '#',
      projectUrl: '#',
      imageUrl: smartFuryImage, 
      isReversed: false
    },
    {
      title: 'Movie Titles API',
      tags: ['HTML', 'CSS', 'Javascript', 'API', 'Version control'],
      bullets: [
        'Uses a public movie API to dynamically fetch and build an expansive collection query list.',
        'Sorts catalog parameters dynamically from A to Z or vice versa instantly via state.',
        'Tracks and counts data thresholds across favorite items stored inside custom sub-containers.'
      ],
      githubUrl: '#',
      projectUrl: '#',
      imageUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=600&auto=format&fit=crop', 
      isReversed: true 
    },
    {
      title: 'Javascript Calculator',
      tags: ['HTML', 'CSS', 'Javascript', 'Node.js'],
      bullets: [
        'Uses custom algorithmic functions built natively in Javascript to compute mathematical logic.',
        'Produces precise sequential arithmetic outputs within a highly responsive display terminal framework.',
        'Handles dynamic edge cases, floating values, and rapid user operation clear sequences seamlessly.'
      ],
      githubUrl: '#',
      projectUrl: '#',
      imageUrl: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=600&auto=format&fit=crop',
      isReversed: false
    }
  ];

  return (
    <section className="w-full bg-[#0E1317] text-white py-16 md:py-24 px-6 lg:px-16 font-sans flex flex-col items-center">
      <div className="max-w-7xl w-full mx-auto space-y-20 md:space-y-28">
        
        {/* SECTION HEADER BLOCK */}
        <div className="text-center space-y-4 max-w-3xl mx-auto flex flex-col items-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white relative pb-4">
            Featured Projects
           
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-3 bg-[#F66F55] rounded-full"></span>
          </h2>
        </div>

        {/* PROJECTS */}
        <div className="space-y-24 md:space-y-32">
          {customProjects.map((project, index) => (
            <ProjectCard 
              key={index}
              title={project.title}
              tags={project.tags}
              bullets={project.bullets}
              githubUrl={project.githubUrl}
              projectUrl={project.projectUrl}
              imageUrl={project.imageUrl}
              isReversed={project.isReversed}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects