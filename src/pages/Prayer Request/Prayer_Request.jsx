import React, { forwardRef } from 'react'
import './Prayer_Request.css'
import $ from 'jquery';
function Prayer_Request({text},ref) {

  const onSubmit=(e)=>{
    e.preventDefault();
    $.ajax({
        url:"https://script.google.com/macros/s/AKfycbyV3FtHMgEpowZ65CYLO3-iB6iLzyvhug1sfW3tFxCpLuHCIRk-i4rHpYrstn_jGIwZ/exec",
        data:$("#submit-form").serialize(),
        method:"post",
        success:function (response){
            alert("Form submitted successfully")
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
        placeholder='Enter your name'/>
        </div>
        
         <div className="field"><label className='label'>Phone no:</label>
        <br/>
        <input className='input' 
        type="number" 
        name="number" 
        placeholder='Enter your Phone No.'/></div>
        
         <div className="field">  <label className='label'>Prayer Request</label>
        <br/>
        <textarea className='inputprayer' name='message' placeholder='Enter Your Request'></textarea></div>
        <div className="button-container">
          <input className="submitbtn" onClick={onSubmit} type="submit" />
        </div>
      
        

      </form>

      <div className="logos">
        <a href='https://www.facebook.com/nithyasahayamathakuruvilassery/' target="_blank">
        <svg xmlns="http://www.w3.org/2000/svg" width="150" height="100" viewBox="5 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
        </a>
        <a href='https://www.youtube.com/@olphchurch6072/featured' target='_blank'>
        <svg className='youtubeicon'  xmlns="http://www.w3.org/2000/svg" width="150" height="100" viewBox="-5 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-youtube"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>


        </a>
      </div>
    </div>
  )
}

export default forwardRef(Prayer_Request)