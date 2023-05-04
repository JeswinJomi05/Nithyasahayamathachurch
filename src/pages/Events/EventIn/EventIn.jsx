import React from 'react'
import { useLocation } from "react-router-dom";

import './EventIn.css'

import SlideShow from './Slide/Slide.jsx';
import VideoLink from './VideoLink/VideoLink';


function EventIn(props) {
  const location= useLocation();
  const data=location.state?.data;




  
  return (
  <div className='eventIn'>
    <div className="leftevent">
    <div className="slideclass"><SlideShow name={data.name}/></div>
    <VideoLink props={data.videolink} />

     </div>


      <div className="contenteventIn">
       
      <div className='event'>
      
     

       <div className="eventincontent">

       <h1 className="eventintitle">{data.name}</h1>
       <h3>{data.date}</h3>
       <h2 className="eventindescription">
       {data.description}       </h2>

       </div>
      
   </div>
      </div>
    

  </div>
  )
}

export default EventIn