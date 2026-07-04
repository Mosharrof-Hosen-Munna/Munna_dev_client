import React from 'react'
import Hero from './Hero/Hero'
import Aboutme from './Aboutme/Aboutme'
import Contact from './Contact/Contact'
import EducationAndWork from './EducationAndWork/EducationAndWork'
import Skills from './Skills/Skills'
import Projects from './Projects/Projects'

const Home = () => {
  return (
    <div>
        <Hero/>
        <Aboutme/>
        <EducationAndWork/>
        <Skills/>
        <Projects/>
        <Contact/>
    </div>
  )
}

export default Home