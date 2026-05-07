import React from 'react'
import jin from "../assets/zh_home_zakya_out_of_stock.svg"
import pin from "../assets/zakya2.png"
import lin from "../assets/reorder2.png"
import AOS from 'aos';
import 'aos/dist/aos.css'; // You can also use <link> for styles
// ..
AOS.init({
  // Global settings:
  disable: false, // accepts following values: 'phone', 'tablet', 'mobile', boolean, expression or function
  startEvent: 'DOMContentLoaded', // name of the event dispatched on the document, that AOS should initialize on
  initClassName: 'aos-init', // class applied after initialization
  animatedClassName: 'aos-animate', // class applied on animation
  useClassNames: false, // if true, will add content of `data-aos` as classes on scroll
  disableMutationObserver: false, // disables automatic mutations' detections (advanced)
  debounceDelay: 50, // the delay on debounce used while resizing window (advanced)
  throttleDelay: 99, // the delay on throttle used while scrolling the page (advanced)
  

  // Settings that can be overridden on per-element basis, by `data-aos-*` attributes:
  offset: 120, // offset (in px) from the original trigger point
  delay: 0, // values from 0 to 3000, with step 50ms
  duration: 400, // values from 0 to 3000, with step 50ms
  easing: 'ease', // default easing for AOS animations
  once: false, // whether animation should happen only once - while scrolling down
  mirror: false, // whether elements should animate out while scrolling past them
  anchorPlacement: 'top-bottom', // defines which position of the element regarding to window should trigger the animation

}

);

const fifth = () => {
  return (
    <>
    <div className='relative bg-gray-100 bottom-100'>
        <div className='text-black text-6xl font-bold ml-100 mt-10 pt-50'>Discover what Amjad can do</div>
        <div className='text-black text-6xl font-bold ml-145 mt-5'>for your store</div>

        <div className='ml-50 mt-95'>
            <p className='text-orange-500 text-xl'>Inventory Management</p>
            <h1 className='text-5xl font-bold'>Never run out of</h1>
            <h1 className='text-5xl font-bold'>stock again</h1>
            <h2 className='text-gray-600 text-xl mt-4'>Gone are the days of being out-of-stock. Have</h2>
            <h2 className='text-gray-600 text-xl'>the right stock at the right time with Amjad.</h2>
            <h2 className='text-gray-600 text-xl'>Reorder items exactly when they're needed by</h2>
            <h2 className='text-gray-600 text-xl'>setting reorder and alert points for your</h2>
            <h2 className='text-gray-600 text-xl'>inventory.</h2>
        </div>

        <div >
        <div data-aos="fade-left">
           <div className="relative ml-180 bottom-120 "> <img src={pin}  alt="" className="w-[250]"/></div></div>
           <div  data-aos="fade-up-left" data-aos-delay="500"><div className=" relative ml-275 bottom-250"> <img src={lin}  alt="" className="w-100"/></div></div>
        </div> 
        

        <p> </p>

      
    </div>

    </>
  )
}

export default fifth
