import React from 'react'
import { useLocation } from "react-router-dom";
function VideoLink(props){
    const location= useLocation();
  const data=location.state?.data;

    if(props==null){

        return <h1></h1>; 
    }
    return(
    <a href={props} target='_blank'><h1 className='youtubeevent'>Watch on Youtube</h1>   </a>

    )
}
export default VideoLink