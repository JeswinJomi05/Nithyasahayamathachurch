import React, {  useRef } from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'
import { CustomLink } from '../../hooks/CustomLink';
import { menubtn,closebtn } from '../../assets/icons/icons';

function Navbar(){
  
  const navref = useRef()
  const shownav=()=>navref.current.classList.toggle("resp_nav");
  
return (

  <header>

    <nav className='nav'>

      <ul className='navt' ref={navref}>
        <Link onClick={shownav}><CustomLink to="/">Home</CustomLink></Link>
        <Link onClick={shownav}><CustomLink to="/events">Events</CustomLink></Link>
        <Link onClick={shownav}> <CustomLink to="/about">About</CustomLink></Link>
        <Link onClick={shownav}> <CustomLink to="/prayer-request">Request a Prayer </CustomLink></Link>
        <button onClick={shownav} className='nav-btn nav-close-btn' >{closebtn}</button>
      </ul>

    </nav>

    <button onClick={shownav} className='nav-btn nav-open ' >{menubtn}</button>

  </header>
)

}


export default Navbar;