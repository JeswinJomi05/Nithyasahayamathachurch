import Navbar from './components/Navbar/Navbar.jsx'
import './App.css';
import React, { useRef } from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home/Home.jsx';
import Events from './pages/Events/Events.jsx';
import About from './pages/About/About.jsx';
import Prayer_Request from './pages/Prayer Request/Prayer_Request.jsx';
import EventIn from './pages/Events/EventIn/EventIn.jsx'
import Login from './Admin/Login/Login.jsx';
import AdminHome from './Admin/Home/AdminHome.jsx';
import EventAdd from './Admin/EventAdd/EventAdd.jsx';
function App() {
  
  const ref = useRef(null);
  return (
    
    <div className='parent'>
    <div className='navbar' > <Navbar /></div>

     
      <div className="container">
        <Routes>
          <Route path='/' element={<Home ref={ref}/>}/>
          <Route path='/events' element={<Events/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/prayer-request' element={<Prayer_Request />}/>
          <Route path='/eventIn' element={<EventIn/>}/>
          
          <Route path='/admin' element={<Login/>}/>
          <Route path='/eventadd' element={<EventAdd/>}/>
          
        </Routes>
      </div>
    </div>
  ); 
}

export default App;
