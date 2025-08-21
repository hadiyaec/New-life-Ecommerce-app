import image from 'next/image'
import React from 'react'
import bgabout from '../../../public/images/bgabout.jpeg';

export default function aboutus() {
  return (
       <div
      style={{
        height: "480px",
        backgroundImage:'url("/images/bgabout.jpeg")',
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      <p style={{padding:"10px", paddingLeft:"30px"}}><br></br>
        The future of e-commerce is sustainable, equitable and inclusive. As we
        continue to drive changes across key areas of our operations, our
        commitment is embedded in our vision to create a positive impact, for
        the planet and communities.
      </p>
    </div>

  )
}
