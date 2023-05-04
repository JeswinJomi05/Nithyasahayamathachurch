import React, {useEffect, useState} from 'react'
import './AdminHome.css'
import { CustomLink } from '../../hooks/CustomLink'
import { Link } from 'react-router-dom'
import AdminEvent from '../AdminEvent/AdminEvent'
import { Firebase} from "../../firebase/config.js"
import 'firebase/compat/firestore';
import Loader from '../../components/Loader/Loader'


function AdminHome() {
  const [Event,setEvent]=useState([])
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
  return (
  <>
  <Loader/>
  <div className='FTA'>
      <Link>
         <CustomLink to="/eventadd">
          <button className='AdminAddbutton'  >+</button>
        </CustomLink>
       </Link>
</div>
  </>
  
  )
 }
  
  return (
    
    <div className='AdminHome'>
      <div className='AdminBloc'></div>
      <div >

        {    
         Event.map((res)=><AdminEvent event={res} key={res.key}/>)
          
        }
        
          
            
          
           
           
      
        
        
        

      
      </div>
      <div className='FTA'>
      <Link>
         <CustomLink to="/eventadd">
          <button className='AdminAddbutton'  >+</button>
        </CustomLink>
       </Link>
</div>
    </div>
  ) 
}

export default AdminHome