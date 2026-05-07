import React from 'react'
import pic from "../assets/bakkery1.avif"
import back from "../assets/oo.webm"

const second = () => {
  return (
    <>
    <div className='relative bg-neutral-900 pl-25'>
    <div className=' '>
      <img src={pic} alt=""className='ml-15 w-350 h-180' />
    </div>
    <div className=' bg-orange-500 h-150 w-350 ml-15'> 

    <video 
        className="w-300 rounded-2xl shadow-lg ml-25 relative bottom-30  " 
        autoPlay 
        muted 
        loop
      >
        <source src={back} type="" />
      
      </video>
        
    </div>
    </div>
        </>
  )
}

export default second
