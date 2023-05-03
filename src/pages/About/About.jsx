import React from 'react'
import Parish from './ParishHall/Parish'
import AboutDemo from '../../components/About Demo/AboutDemo'
import './About.css'
import Mass from './HolyMass Timing/Mass'
import Aboutmore from './Aboutmore/Aboutmore'
function About() {
  
  return (
<div className="about">
  <AboutDemo className="AboutButton"/>
  <Mass/>
  <Aboutmore/>
  <Parish />
</div>

  )
}

export default About