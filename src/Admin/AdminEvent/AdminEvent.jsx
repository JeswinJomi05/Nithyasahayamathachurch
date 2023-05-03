import React,{useState,useEffect} from 'react'
import './AdminEvent.css'
import Event from '../../pages/Events/Event'
import { deletebtn  } from '../../assets/icons/icons'
import { Firebase,storage } from "../../firebase/config.js"
import {ref, uploadBytes,listAll,getDownloadURL} from 'firebase/storage'
import {getFirestore, doc, deleteDoc} from "firebase/firestore";



function AdminEvent(event,key) {

  const [imageList,setimageList]=useState([])
  const db = getFirestore();
        const docRef = doc(db, "events", event.event.key);
  const imageListef=ref(storage,event.event.name)
      useEffect(()=>{

      listAll(imageListef).then((res)=>{
  
      res.items.forEach((item)=>{
      getDownloadURL(item).then((url)=>{
      setimageList((prev)=>[...prev,url])
    })
  })
})
},[])



 
    
 const deleteEvent =()=>{
  
  
  imageList.map((url)=>{
    let pictureRef = storage.refFromURL(url);
   //2.
    pictureRef.delete()
  })
  deleteDoc(docRef).then(()=>window.location.reload())
  
 }
  
  
  return (
    <>
     <div className="adminevent">
        <Event event={event.event}/>
       
   
    </div>
    <div className="admineventbtn">
       
        <button className='deletebtn' onClick={()=>deleteEvent()}>{deletebtn}</button>
    </div>
    
    
    </>
   
  )
}

export default AdminEvent