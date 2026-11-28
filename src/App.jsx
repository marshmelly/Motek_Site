import { BrowserRouter, Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import {Navbar} from './Pages/Navbar'
import { Home } from './Pages/Home'
import { Services } from './Pages/Services'


function App() {
  

  return (
    <>
    
   <BrowserRouter>
   <Navbar />
      
   <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/services" element={<Services />} />
    
    
   </Routes>
   
   </BrowserRouter>
   
    </>
  )
}

export default App