import React from 'react'
import call from "../assets/call.png"
import whattsapp from "../assets/whastsappsimple.png"

const navbar = () => {
  return (
    <div  className='w-384 h-10 bg-white-200  '>
        <div className='pt-2 pl-9 flex '>
     <img src={call} alt="" width={25}  />
    <p className='pl-2'> Toll free - 1800 102 9944 </p>

    <div className='flex pl-7'>
        <img src={whattsapp} alt=""  width={25} />

        <h1 
     className='pl-2 cursor-pointer'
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


      
     </div>




     </div>
    
    
    </div>
  )
}

export default navbar
