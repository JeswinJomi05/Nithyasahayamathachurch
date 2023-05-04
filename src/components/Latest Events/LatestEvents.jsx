import './LatestEvents.css'
import Event from '../../pages/Events/Event' 
import React,{useState, useEffect} from 'react'
import { Firebase } from "../../firebase/config.js"
import 'firebase/compat/firestore';
import Loader from '../Loader/Loader';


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
 }if(Eventer[0] == null){
  return <h1>Something went wrong</h1>
 }
 if(Eventer[1] == null){
  return  <Event event={Eventer[0]}/>
 }
  return (
    <>
  <Event event={Eventer[0]}/>
  <Event event={Eventer[1]}/>

    
    </>
  
   
    
    
  )
}

export default LatestEvents