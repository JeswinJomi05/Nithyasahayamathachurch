import React,{useState,useEffect} from 'react';
import { Slide } from 'react-slideshow-image';
import 'react-slideshow-image/dist/styles.css'
import './Slide.css'
import { Firebase,storage } from "../../../../firebase/config.js";
import 'firebase/compat/firestore';
import {ref, uploadBytes,listAll,getDownloadURL} from 'firebase/storage'
import Loader from '../../../../components/Loader/Loader'






function SlideShow(name) {

  const [imageList,setimageList]=useState([])
  const [loading,setLoading]=useState(true)

  const imageListef=ref(storage,name.name)
  useEffect(()=>{
      
      listAll(imageListef).then((res)=>{
  
      res.items.forEach((item)=>{
      getDownloadURL(item).then((url)=>{
      setimageList((prev)=>[...prev,url])
      
    }).then(()=>{ 
      setLoading(false)
      console.log(imageList)
    })
  
  })
})
},[])
const divStyle = {
 
  alignItems: 'center',
  justifyContent: 'center',
  backgroundSize: 'cover',

}



if(loading){
  return(
    <div style={{    display: "grid",
    placeItems: "center"}}>
    <Loader/>
    
  </div>
  )
 }
    return (
        <div className="slide-container">
          <Slide className='slider'>
           {imageList.map((slideImage,index)=> (
            <img className='slideimages' style={divStyle} src={slideImage} ></img>
            ))} 
          </Slide>
        </div>
      )
}

export default SlideShow