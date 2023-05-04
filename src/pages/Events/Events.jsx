import React,{useState,useEffect} from 'react'
import Event from './Event'
import { CustomLink } from '../../hooks/CustomLink'
import './Events.css'
import Loader from '../../components/Loader/Loader'
import {Link} from 'react-router-dom'
import { Firebase } from "../../firebase/config.js"
import {orderBy} from 'firebase/firestore';


function Events() {

  const [Eventer,setEvent]=useState([])
  const [loading,setLoading]=useState(true)
  
  useEffect(()=>{
  const  getEvent=[];
     const Events=  Firebase.firestore().collection('events').orderBy('date','desc').onSnapshot((querySnapshot)=>{
      querySnapshot.forEach((doc)=>{
        getEvent.push({
          ...doc.data(),
          key:doc.id,
        })
        setEvent(getEvent)
        setLoading(false)
        
  
  })
  })
       return ()=>Events()


      
    },[])

 if(Eventer==null){
  return <h1>There is no Events</h1>
 }
 if(loading){
  return(
    <div style={{    
      display: "grid",
    placeItems: "center"
    }}>
    <Loader/>
  </div>
  )
 }

return (
    <div className="eventPage">

   {  
    Eventer.map((res)=><Link> <CustomLink to="/eventIn" state={{data:res}} ><Event event={res}/></CustomLink></Link>
 
   )
    
    }
   
    
        
      

    </div>

    
  )
}


export default Events

//    onSnapshot((querySnapshot)=>{
//     querySnapshot.forEach((doc)=>{
//       getEvent.push({
//         ...doc.data(),
//         key:doc.id,
//       })
//       setEvent(getEvent)
//       setLoading(false)
      

// })
// })