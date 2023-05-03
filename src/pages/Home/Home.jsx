import React, { forwardRef, useRef } from 'react'
import Banner from '../../components/Banner/Banner.jsx'
import ContentList from '../../components/Content List/ContentList.jsx'
import AboutDemo from '../../components/About Demo/AboutDemo.jsx'
import LatestEvents from '../../components/Latest Events/LatestEvents.jsx'
import Prayer_Request from '../Prayer Request/Prayer_Request.jsx'
import './Home.css'
function Home({text},ref) {
 
  return (
  
   <div>

    <Banner ref={ref} />
    <ContentList/>
    <h1 className='titlehome'>About</h1>
    <AboutDemo/>
    <h1 className='titlehome'>Latest Events</h1>
    <LatestEvents/>
    <h1 className='titlehome'  >Prayer Request</h1>
    <div style={{height:"30px"}}></div>
    <Prayer_Request ref={ref} />
    </div>
  )
}

export default forwardRef (Home)