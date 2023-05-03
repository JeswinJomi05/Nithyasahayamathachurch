import './LatestEvents.css'
import Event from '../../pages/Events/Event' 
import React,{useState, useEffect} from 'react'
import { Firebase,storage } from "../../firebase/config.js"
import 'firebase/compat/firestore';
import Loader from '../Loader/Loader';
import {Link,Route, Routes} from 'react-router-dom'
import { CustomLink } from '../../hooks/CustomLink';

function LatestEvents() {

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

 
 if(loading){

  return(
  <div style={{    display: "grid",
    placeItems: "center"}}>
    <Loader/>
  </div>
  ) 
 }
  return (
    <>
  <Event event={Eventer[0]}/>
  <Event event={Eventer[1]}/>

    
    </>
  
   
    
    
  )
}

export default LatestEvents