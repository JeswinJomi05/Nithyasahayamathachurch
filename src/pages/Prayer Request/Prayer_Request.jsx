import React, { forwardRef } from 'react'
import './Prayer_Request.css'
import $ from 'jquery';
import { facebook, youtube } from '../../assets/icons/icons';
function Prayer_Request({text},ref) {

  const onSubmit=(e)=>{
    e.preventDefault();
    $.ajax({
        url:"https://script.google.com/macros/s/AKfycbyV3FtHMgEpowZ65CYLO3-iB6iLzyvhug1sfW3tFxCpLuHCIRk-i4rHpYrstn_jGIwZ/exec",
        data:$("#submit-form").serialize(),
        method:"post",
        success:function (response){
          
            window.location.reload()
           
        },
        error:function (err){
            alert("Something Error")

        }
    })
  }
  return (
    <div className="prayerclass" ref={ref}>
      <form className='form' id='submit-form'  action="">
        <div className="field">
        <label className='label'>Name:</label>
        <br/>
        <input className='input' 
        type="text" 
        name="username" 
        required
        placeholder='Enter your name'></input>
        </div>
        
         <div className="field"><label className='label'>Phone no:</label>
        <br/>
        <input className='input' 
        type="number" 
        
        name="number" 
        placeholder='Enter your Phone No.'></input></div>
        
         <div className="field">  <label className='label'>Prayer Request</label>
        <br/>
        <textarea className='inputprayer' name='message' placeholder='Enter Your Request' required></textarea></div>
        <div className="button-container">
          <input className="submitbtn" onClick={onSubmit} type="submit" />
        </div>
      
        

      </form>

      <div className="logos">
        <a href='https://www.facebook.com/nithyasahayamathakuruvilassery/' target="_blank">
          {facebook}
        </a>
        <a href='https://www.youtube.com/@olphchurch6072/featured' target='_blank'>
          {youtube}

        </a>
      </div>
    </div>
  )
}

export default forwardRef(Prayer_Request)