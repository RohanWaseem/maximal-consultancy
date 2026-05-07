import React from 'react'

const video = () => {
  return (
    <div className=''>
       
       <div className='w-340 h-190 bg-gray-300 ml-40  rounded-4xl mt-5  mb-5'>
        <iframe   width="650" className=' rounded-xl relative left-20 top-15 '
                height="650"  title="YouTube video player" src="https://www.youtube.com/embed/Nhizyjs9tBM" frameborder="0"allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
            ></iframe>
<div className='relative left-200 bottom-100 '>
        <h1 className='text-4xl font-bold  '>What makes Zakya the favorite</h1>
        <h1 className='text-4xl font-bold pt-3'>retail POS for businesses?</h1>
        <h1 className='text-xl relative top-5'>Witness how Zakya streamlines business operations,</h1>
        <h1 className='text-xl relative top-5'>enhances customer service, and drives profitability. Hear</h1>
        <h1 className='text-xl relative top-5'>the firsthand experiences of our customers and discover</h1>
        <h1 className='text-xl relative top-5'>how Zakya can transform your business, too.</h1>
        <button className='relative top-15 bg-black text-white w-70 h-15 rounded-full text-xl '>Explore success stories</button>
        </div>
       </div>
    


    </div>
  )
}

export default video
