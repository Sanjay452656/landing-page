import React from 'react'

const Hero3 = () => {
  return (
  <div className='h-[100vh] bg-[#f1eee9] relative pt-10'>
      <div className="  mr-50 float-right">
        <img 
          className=' object-contain w-[35vw] h-[90vh]'
          src="/src/dash-image-1800x2160.png" 
          alt="Dash background"
        />
        <video _
          className='absolute top-20 right-100 w-[50vw]'
          src="/src/dash-security-transparent-ui-1080x674-v2.webm"
          autoPlay
          muted
          loop
          playsInline
        ></video>
      </div>
    </div>
  )
}

export default Hero3
