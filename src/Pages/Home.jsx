
/*
  HOME PAGE

  This file acts as the main container for all the sections
  that visitors will see when they open the Motek website.

  Each section is imported from its own file, allowing us
  to manage the design independently.
*/

// Import the homepage sections
import { Hero } from './Hero'
import { About } from './About'
import { Services } from './Services'
import { Portfolio } from './Portfolio'
import { WhyChooseUs } from './WhyChooseUs'
import { Testimonials } from './Testimonials'
import { Contact } from './Contact'

// Main Home component
export const Home = () => {
  return (
    <>
      {/* 1. Hero - The first section visitors see */}
      <Hero />

      {/* 2. Portfolio - Previous design and printing work */}
      <Portfolio />

      {/* 3. About - Introduction to Motek Inventions */}
      <About />

      {/* 4. Services - What Motek offers */}
      <Services />    

      {/* 5. Why Choose Us - Reasons to work with Motek */}
      <WhyChooseUs />

      {/* 6. Testimonials - Feedback from clients */}
      <Testimonials />

      {/* 7. Contact - How to reach Motek Inventions */}
      <Contact />
    </>
  )
}
