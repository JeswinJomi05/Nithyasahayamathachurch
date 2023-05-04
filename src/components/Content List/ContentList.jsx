import React from 'react'
import './ContentList.css'
import {Divider } from 'antd'
function ContentList() {
  return (
    <div className='contentlist'>
        <h1 className='elementmain'>100+ <br/> Families</h1>
        <Divider className='elementdiv' style={{borderColor:"#feb729"  ,border:" 5px solid #feb729",borderRadius:"75px" }} type='vertical'></Divider>
        <h1 className='elementmain'>Parish <br/> Council</h1>
        <Divider className='elementdiv' style={{borderColor:"#feb729"  ,border:" 5px solid #feb729",borderRadius:"75px" }} type='vertical'></Divider>
        <h1 className='element'>KCYM</h1>
        <Divider className='elementdiv' style={{borderColor:"#feb729" ,border:" 5px solid #feb729",borderRadius:"75px" }} type='vertical'></Divider>
        <h1 className='element'>CLC</h1>
        <Divider className='elementdiv' style={{borderColor:"#feb729" ,border:" 5px solid #feb729",borderRadius:"75px" }} type='vertical'></Divider>

    </div>
  )
}

export default ContentList