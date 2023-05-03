import React,{useState,useEffect} from 'react'
import './Event.css'
import { Firebase,storage } from "../../firebase/config.js"
import 'firebase/compat/firestore';
import {ref, uploadBytes,listAll,getDownloadURL} from 'firebase/storage'
function Event(event) {

  event=event.event;
  const [imageList,setimageList]=useState([])
 

  const imageListef=ref(storage,event.name)
  useEffect(()=>{
      listAll(imageListef).then((res)=>{
  
      res.items.forEach((item)=>{
      getDownloadURL(item).then((url)=>{
      setimageList((prev)=>[...prev,url])
    })
  })
})
},[])


  
  return (
    
         
         <div className='event'>
       
       
          <img className='eventimage' src={imageList[0]}></img>
      

        <div className="eventcontent">

        <h1 className="eventtitle">{event.name}</h1>
        <h3>{event.date}</h3>
        <h2 className="eventdescription">
        {event.description}
        </h2>

        </div>
       
    </div>
    
  )
}

export default Event