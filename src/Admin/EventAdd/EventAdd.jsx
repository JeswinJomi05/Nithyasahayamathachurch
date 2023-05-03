import React,{useState} from 'react'
import './EventAdd.css'
import { Firebase,storage } from "../../firebase/config.js"
import 'firebase/compat/firestore';
import AdminHome from '../Home/AdminHome'
import {ref, uploadBytes,listAll,getDownloadURL} from 'firebase/storage'
function EventAdd() {
  const [name, setName] = useState("");
  const [date, setDate] = useState(null);
  const [description, setDescription] = useState("");
  const [file, setFile] = useState("");
  const [uploadImg,setuploadImg]=useState();
  const [youtubelink,setyoutubelink]=useState(null);

  const handleSubmit = (event) => {

    event.preventDefault();
    
    Firebase.firestore().collection('events').add({
      name:name,
      date:date,
      description:description,
      videolink:youtubelink,
     
    })

    for(let i=0;i<uploadImg.length;i++){
       if(uploadImg==null) return;
   const Imgref=ref(storage,`${name}/${uploadImg[i].name}`)
      uploadBytes(Imgref,uploadImg[i]).then(()=>{
     
      })
    }
    window.history.go(-1)

    

    
   
  }
  function handleUpload(){
   
  }
  return (
    <div className='EventAdd'>
      <h1>Add Event</h1>
      
      <form onSubmit={handleSubmit}>

      <label className='eventlabel'>Event Name: </label>
      <br/>
      <input className='eventinput nameinput' type="text" value={name} required onChange={(e) => setName(e.target.value)} />
      
      <br/>
      <br/>
      
      <label className='eventlabel'>Event Date: </label>
      <br/>
      <input className='eventinput dateinput' type="date" value={date} required onChange={(e) => setDate(e.target.value)} />

      <br/>
      <br/>

      <label className='eventlabel'>Event Description:</label>
      <br/>
      <textarea className='eventinput desinput' placeholder='Description' required onChange={(e)=>setDescription(e.target.value)} ></textarea>

      <br/>
      <br/>

      <label className='eventlabel'>Event Video Link:</label>
      <br/>
      <input className='eventinput nameinput' type="text" value={youtubelink} onChange={(e) => setyoutubelink(e.target.value)} />

      <br/>
      <br/>

      <label className='eventlabel'>Upload Images:</label>
      <br/>
      <input  className='fileinput' type="file" id="myFile" name="filename" multiple  onChange={(e)=>{
          
  var imageFile = e.target.files;

  setuploadImg(imageFile)

   



      }} required></input>

      <br/>


      <input className='eventsubmit' type="submit" />

    </form>

    </div>
  )
}

export default EventAdd