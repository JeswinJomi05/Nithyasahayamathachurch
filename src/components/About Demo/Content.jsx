import React from 'react'
import './Content.css'
import {Link} from 'react-router-dom'
import { CustomLink } from '../../hooks/CustomLink'
function Content() {
  return (
    <div className='contentonly'>
        <h1  className='aboutcontent'>
        Nithyasahayamatha church is located in the picturesque village of Kuruvilassery, in Thrissur . Our church is led by Father Antus Puthenveetil, who is devoted to serving the spiritual needs of our congregation. Our community of believers is committed to living out Jesus Christ's teachings. Our church serves as a communal gathering for individuals of all ages to congregate and participate in the worship and adoration of Jesus Christ while concurrently expanding their spiritual beliefs.</h1>
        <div className="buttonlearn">

        <Link> <CustomLink to="/about"  > <button  className='btn'>Learn More</button></CustomLink></Link>
         
          
          </div>

    </div>
    
  )
}

export default Content