import { BrowserRouter, Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import {Navbar} from './Pages/Navbar'
import { Home } from './Pages/Home'
import { About } from './Pages/About'
import { Services } from './Pages/Services'
import { Portfolio} from './Pages/PreRelease_Portfolio'
import { Contact} from './Pages/PreRelease_Contact'


function App() {
  

  return (
    <>
    
   <BrowserRouter>
   <Navbar />
      
   <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/services" element={<Services />} />
    <Route path="/about" element={<About />} />
    <Route path="/portfolio" element={<Portfolio />} />
    <Route path="/contact" element={<Contact />} />
   </Routes>
   
   </BrowserRouter>
   
    </>
  )
}

export default App