import React from 'react'
import pic from "../assets/mail.jpg"
import { IoMailUnreadOutline } from "react-icons/io5";
import whattsapp from "../assets/whastsappsimple.png"

const end = () => {
  return (
    <>
    
    <div className=' bg-black z-520  relative top-50  '>
    <div>
    <IoMailUnreadOutline  className="w-10 h-10 relative left-22 text-white top-3 "  /> 
      <p className='text-orange-500 text-2xl relative left-34 bottom-7'>support@amjad.com</p>
      <hr className='text-white ml-10 mr-10 relative bottom-2' />
      </div>
    <div>
       <h1 className='font-black text-white relative ml-22 text-3xl  top-20'>MAXIMAL CONSULTANCY</h1> 
       <div className='ml-22 relative top-29 '>
       <h1 className='text-white   '>Zakya is a division of Zoho Corporation, which has</h1>
       <h1 className='text-white'>been in business for over 25 years in cloud</h1>
       <h1 className='text-white'>software. Our customers have been the center of</h1>
       <h1 className='text-white'>everything we do, and the idea for Zakya was born</h1>
       <h1 className='text-white'>as an extension of that same principle.</h1></div>
    </div>

    <h1 className='text-gray-500 ml-170 relative bottom-20 text-xl'>QUICK LINKS</h1>
    <h1 className='text-white ml-170  relative bottom-15'>Contact Us </h1>

    <h1 className='text-gray-500 ml-280 relative bottom-33 text-xl'>COMPANY</h1>
    <h1 className='text-white ml-280 relative bottom-30'>Our Story</h1>
    <h1 className='text-white ml-280 relative bottom-27'>Privacy Policy</h1>
    <h1 className='text-white ml-280 relative bottom-24'>Terms</h1>

    <h1 className='text-gray-500 ml-350 relative bottom-58 text-xl'>PHONE</h1>
    <img src={whattsapp} alt="" className='w-7 h-7 ml-350 relative bottom-52' />
   
     
         {/* whattsapp  */}


<h1 
  className='text-white ml-360 relative bottom-59 text-xl cursor-pointer' 
  onClick={() => {
    let number = "923214070758"; // WhatsApp Number
    let whatsappWebURL = `https://web.whatsapp.com/send?phone=${number}`;
    
    // Ek global variable use karein existing tab track karne ke liye
    if (window.whatsappTab && !window.whatsappTab.closed) {
      // ✅ Agar WhatsApp tab already open hai, to usi mein open karega
      window.whatsappTab.location.href = whatsappWebURL;
      window.whatsappTab.focus(); // Tab ko active karega
    } else {
      // ✅ Agar WhatsApp Web open nahi hai, to ek new tab kholega
      window.whatsappTab = window.open(whatsappWebURL, "_blank");
    }
  }}
>
  +92 321 4070758
</h1>


  <hr  className='text-white ml-10  mr-10' />

    <div>
  <h1 className='text-white relative left-170 pt-3 '>  Zakya is a division of Zoho Corporation.</h1>
  <h1 className='text-white relative left-155 pt-2'>© 2025, Zoho Corporation Pvt. Ltd. All Rights Reserved.</h1>
    </div>
    </div>



    </>
  )
}

export default end
