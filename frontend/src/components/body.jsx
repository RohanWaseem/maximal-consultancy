import React from 'react'
import { Link } from 'react-router-dom'
const body = () => {
  return (
    <div className='w-422 h-200 bg-neutral-900 text-white pl-15 '>
        <div className='flex'>
            <h1 className='text-3xl font-bold italic pl-5 pt-5'>MAXIMAL CONSULTANCY</h1>
            <div className='pt-5'>
               <div className='bg-orange-500 ml-230 text-white w-40 h-10  rounded-full'>
           <Link to="/contact"> <h1 className='pl-8  text-lg pt-1' >Contact Us</h1></Link>
            </div>
            </div>
            </div>
            <div className="relative top-10">
            <div>
                <h1 className='pt-30 text-3xl pl-100 text-orange-500'>Introducing M.Amjad: The modern retail POS</h1>
            </div>

            <div className=''>
                <h1 className=' pt-2 pl-80 text-7xl font-black' >Beyond sales. Beyond</h1>
                <h1 className='pt-2 pl-65 text-7xl font-black'>walls.In one hour or less.</h1>
            </div>

            <div>
                <p className='pt-10 pl-62  text-xl'>Running a retail business is easier with Amjad. We help you sell better, manage your entire business,</p>
                <p className='pt-2 pl-71 text-xl'>and join the digital revolution in one hour or less. Welcome to the Modern Retail POS.</p>
            </div>
      <div className='pt-10'>
            <div className='bg-orange-500 ml-150 text-white w-60 h-15  rounded-full'>
            <Link to="/contact"> <h1 className='pl-14  text-2xl pt-3' >Contact Us</h1></Link>

            </div>
            </div>
            </div>


    </div>
  )
} 

export default body
