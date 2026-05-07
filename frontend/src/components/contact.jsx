import React, { useState, useMemo } from 'react';
import Select from 'react-select';
import countryList from 'react-select-country-list';

const Contact = () => {
  const [value, setValue] = useState('');
  const [name , setName] = useState("")
  const [phone , setPhone] = useState("")
  const [email , setEmail] = useState("")
  const [country , setCountry] = useState("")



  const options = useMemo(() => countryList().getData(), []);

  // const changeHandler = (value) => {
  //   setValue(value);
   
  // };

  const handleChange = (selectedOption) => {
    setValue(selectedOption);        // react-select ke liye object store karega
    setCountry(selectedOption.value); // Sirf country ka name store karega
  };


  const collectData =async (e) =>{
    e.preventDefault();
    let result = await fetch  ("http://localhost:4000/",{
      method:'post',
      body : JSON.stringify({name,email,phone,country}),
      headers:{
        'Content-Type': 'application/json'
      },
    });
    result = await result.json;
    localStorage.setItem("users", JSON.stringify(result));
  }

  

  return (
    <>
    <div className='h-10'>
    <div className='bg-black w-136 text-white h-203'>
     <h1 className='font-black text-3xl ml-20 pt-30 italic'> MAXIMAL CONSULTANCY </h1>
     <hr  className='mt-30 w-60 ml-30 text-gray-500'/>
     <h1 className='mt-10 ml-30 text-xl'>Running a retail business is <br />easier with Zakya. We help <br /> you sell better, manage <br /> your entire business, and <br />
      join the digital revolution in <br /> one hour or less.</h1>
      <hr  className='mt-10 w-60 ml-30 text-gray-500'/>
      <h1 className='text-2xl text-gray-300 ml-5 mt-50'>Need assistance?</h1>
      <h1 className='ml-5 text-gray-300  '>Reach out to us</h1>

    </div>
    <div >
    <form onSubmit={collectData} className='relative bottom-203'>

    <div className='bg-white w-290 ml-136 h-204'>
      <h1 className='text-5xl font-bold pl-60 pt-20'>Contact Us</h1>
      <h1 className='pl-60 pt-5 text-xl font-semibold'>Thank you for your interest in Amjad. Fill in the form</h1>
      <h1 className='pl-60 text-xl font-semibold'>below and we'll get in touch with you soon.</h1>

      <label htmlFor="name" className='pl-60 relative top-5'>Name</label><br />
      <input type="text" placeholder="What do we call you?" className="p-6 border-1 ml-60 relative top-7 w-150 h-10"
       value={name} onChange={(e) =>setName(e.target.value)} /><br />

      <label htmlFor="phone" className='pl-60 relative top-10'>Phone</label><br />
      <input type="tel" placeholder="Phone" className="p-6 border-1 ml-60 relative top-12 w-150 h-10"
       value={phone} onChange={(e) =>setPhone(e.target.value)} /><br />

      <label htmlFor="email" className='ml-60 relative top-15'>Email Address</label><br />
      <input type="email" placeholder="Please enter your business email ID" className='p-6 border-1 ml-60 relative top-17 w-150 h-10'
       value={email} onChange={(e) =>setEmail(e.target.value)} /><br />

      <label htmlFor="country" className='ml-60 relative top-20'>Country</label>
    

<Select
        options={options}
        value={value} // react-select object pass karega
        onChange={handleChange} // Dono states ek saath update hongi
        className="border border-black ml-60 relative top-24 w-[600px] h-10 "
      />

      <p className='ml-60 mt-29'>By submitting this form, you agree to the processing of personal data according to</p>
      <p className='ml-60'>our Privacy Policy.</p>

      <button type='submit' className='ml-60 mt-5 bg-orange-600 w-150 h-10 text-3xl rounded-full hover:bg-orange-800'>SUBMIT</button>
    </div>
    </form>
    </div>
    </div>
    </>
  );
};

export default Contact;
