import { BrowserRouter, Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import {Navbar} from './Pages/Navbar'
import { Home } from './Pages/Home'
import { About } from './Pages/About'
import { Services } from './Pages/Services'
import { Portfolio} from './Pages/Portfolio'
import { Contact} from './Pages/Contact'
import { Footer } from './Pages/Footer'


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
   <Footer />
   </BrowserRouter>
   
    </>
  )
}

export default App