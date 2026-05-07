import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import First from './components/first'
import Contact from './components/contact'








const App = () => {
  return (

      <Router>
 
 <Routes>
  <Route path="/" element={<First/>}/>
  
  <Route path="/contact" element={<Contact/>}/>
    
 
 </Routes>
 

 </Router>

 
 



  )
}

export default App
