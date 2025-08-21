
import React from 'react'
import call from 'images/email.png'


export default function ContactUs() {

  return (
      <div style={{
        height: "480px",
        backgroundImage: 'url("/images/bgcontact.jpeg")',
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}><br></br><p style={{marginLeft:"30px"}}><span style={{fontSize:"14px",fontWeight:"bold"}}>✆call:</span> 0008933083</p>
    <p style={{marginLeft:"30px"}}><span style={{fontSize:"14px",fontWeight:"bold"}}><img src={'/images/email.png'} height={"18px"}/>Email:</span>new.ife@gmail.com</p>
    <br></br>
    {/* <button onClick={()=>{navigate(-1)}} style={{marginLeft:"30px"}}>Back</button> */}

    </div>
  )
}
