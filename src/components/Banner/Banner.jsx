import React, { forwardRef } from 'react'
import './Banner.css'
import cover from '../../assets/images/cover.jpg'
import { navigationbtn } from '../../assets/icons/icons'

function Banner({text},ref) {
  
 const doClick =()=>ref.current?.scrollIntoView({behavior:'smooth'})
 
 return (
    <div class="banner">
           
      <img class="bg" src={cover} alt="ffg"/>
        <div className='gradito'></div>
        <div class="content">
          <div className="text">

            <h1 className="title">Welcome</h1>
            <h1 className="name">NithyaSahayaMatha Church Kuruvilassery</h1>

          </div>
          
          <div className="buttoncontent">

            <button className="location" ><a target="_blank" className="loca"  href='https://goo.gl/maps/xrHfH9kmzaYDULfw9'>{navigationbtn} Location</a></button>
            <button className="prayer" ref={ref} onClick={doClick}>Request a Prayer</button>

          </div>
         
          
        </div>
        
        

    </div>
   
  )
}

export default forwardRef(Banner);