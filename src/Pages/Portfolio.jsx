
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ScrollReveal } from "./ScrollReveal"
import { ArrowUpRight, Image as ImageIcon } from 'lucide-react'
import print from '../assets/Portfolio/Printing.jpeg'
import desk from '../assets/Portfolio/DeskOrganizers.jpeg'
import tent from '../assets/Portfolio/TentBranding.jpeg'
import tabflag from '../assets/Portfolio/TableFlags.jpeg'
import uvsign from '../assets/Portfolio/UVSigns.jpeg'
import extabflags from '../assets/Portfolio/ExecutiveTableFlags.jpeg'
import standard from '../assets/Portfolio/StandardFlag.jpg'
import bottle from '../assets/Portfolio/Baridi.jpeg'
import shirt from '../assets/Portfolio/PoloMockup.jpg'
import wheel from '../assets/Portfolio/Wheelcovers.jpeg'
import stand from '../assets/Portfolio/Qs.jpg'
import poles from '../assets/Portfolio/Poles_square.webp'
import sianalogo from '../assets/Portfolio/LogoDesign.jpg'
import sign from '../assets/Portfolio/3D.png'
import exflags from '../assets/Portfolio/ExecutiveFlag.jpg'
import card from '../assets/Portfolio/Card.jpeg'
import sign2 from '../assets/Portfolio/2DSign.jpg'
import popup from '../assets/Portfolio/PopUp.jpg' 
import telescopic from '../assets/Portfolio/Telescopic.jpg'
import teardrop from '../assets/Portfolio/Teardrop.jpg'


export const Portfolio = () => {

  // NOTE 1:
  // These are the portfolio categories.
  // The first option, "All", displays every project.
  //
  // You can add more categories here, but make sure
  // the project objects below use matching category names.

  const categories = [
    'All',
    'Flags',
    'Printing',
    'Branding',
    'Design',
    'Signage',
    'Banners'
    
  ]


  // NOTE 2:
  // This array contains the portfolio projects.
  //
  // To add a project, copy an object and change:
  // title, category, image, and description.
  //
  // Replace these temporary Unsplash images with
  // photographs of Motek's actual completed work.

  const projects = [
    {
      id: 1,
      title: 'Corporate Print Materials',
      category: 'Printing',
      description: 'Professional printed materials for business communication.',
      Price: 'Ksh 700 per meter',
      image: print,
    },
    {
      id: 2,
      title: 'Executive Desk Organizers',
      category: 'Branding',
      description: 'Branded desk organizers for a professional office environment.',
      Price: 'Ksh 8500',
      image: desk,
    },
    {
      id: 3,
      title: 'Custom Flag Poles',
      category: 'Flags',
      description: 'Branded flag poles for outdoor events and promotions.',
      Price: 'Ksh 10,500',
      image: poles,   
    },
    {
      id: 4,
      title: 'Promotional Branding',
      category: 'Branding',
      description: 'Branded materials designed to improve brand visibility.',
      Price: 'Ksh 500 per meter',
      image: bottle,
    },
    {
      id: 5,
      title: 'UV Signs and Graphics',
      category: 'Signage',
      description: 'High-quality UV printed signs and graphics for indoor and outdoor use.',
      Price: 'Ksh 5000',
      image: uvsign,
    },
    {
      id: 6,
      title: 'Branded Polo Shirts',
      category: 'Printing',
      description: 'Printed stationery for a professional business image.',
      Price: 'Ksh 1,200',
      image: shirt,
    },
    {
      id: 7,
      title: 'Table Flags for Events',
      category: 'Flags',
      description: 'Eye-catching table flags for events and exhibitions.',
      Price: 'Ksh 2,850',
      image: extabflags,
    },
    {
      id: 8,
      title: 'Tent Branding for Outdoor Events',
      category: 'Branding', 
      description: 'Custom branded tents for outdoor events and promotions.',
      Price: 'Ksh 79,000',
      image: tent,                                
    },
    {
      id: 9,
      title: 'Wheel Covers for Vehicles',
      category: 'Branding',
      description: 'Custom-designed wheel covers for vehicles.',
      Price: 'Ksh 2,700',
      image: wheel,

    },
    {
      id: 10,
      title: 'Table Flags for Corporate Events',
      category: 'Flags',
      description: 'Branded table flags for corporate events and meetings.',
      Price: 'Ksh 550',
      image: tabflag,
    },
    {
      id: 11,
      title: 'Poster Design',
      category: 'Design',
      description: 'Creative poster design for advertising and promotion.',
      Price: 'Ksh 1,500',
      image: stand,
    },
    {
      id: 12,
      title: 'Standard Flags',
      category: 'Flags',
      description: 'Standard branded flags for general use.',
      Price: 'Ksh 2,850',
      image: standard,
    },
    {
      id: 13,
      title: 'Logo Design',
      category: 'Design',
      description: 'Custom logo design for brand identity.',
      Price: 'Ksh 1,500',
      image: sianalogo,
    },
    {
      id: 14,
      title: '3D Signage',
      category: 'Signage',
      description: 'Three-dimensional signage for enhanced visibility.',
      Price: 'Ksh 45,000',
      image: sign,
    },
    {
      id: 15,
      title: 'Executve Flags 100 x 150',
      category: 'Flags',
      description: 'Branded executive flags for corporate use.',
      Price: 'Ksh 4,500',
      image: exflags,
    },
     {
      id: 16,
      title: 'Popup Banners',
      category: 'Banners',
      description: 'Attention-grabbing popup banners for events and promotions.',
      Price: 'Ksh 10,500',
      image: popup,
    },
    {
      id: 17,
      title: 'Business Cards',
      category: 'Printing', 
      description: 'Custom-designed business cards for professional networking.',
      Price: 'Ksh 1,200',
      image: card,
    },
    {
      id: 18,
      title: '2D Signage',
      category: 'Signage',
      description: 'Modern 2D signage for clear communication.',
      Price: 'Ksh 15,000',
      image: sign2,
    },
    {
      id: 19,
      title: 'Teardrop Banners',
      category: 'Banners',
      description: 'Eye-catching teardrop banners for events and promotions.',
      Price: 'Ksh 7,500',
      image: teardrop,
    },
   
    {
      id: 20,
      title: 'Telescopic Banners',
      category: 'Banners',
      description: 'Versatile telescopic banners for various promotional needs.',
      Price: 'Ksh 7,500',
      image: telescopic,
    }
  ]


  // NOTE 3: REACT STATE
  //
  // activeCategory stores the category currently selected.
  // Initially, it is "All".
  //
  // setActiveCategory changes the selected category
  // whenever a visitor clicks a filter button.

  const [activeCategory, setActiveCategory] = useState('All')


  // NOTE 4: FILTERING THE PROJECTS
  //
  // filter() creates a new array containing only
  // projects that match the selected category.
  //
  // If "All" is selected, every project is displayed.

  const filteredProjects = projects.filter((project) => {
    return (
      activeCategory === 'All' ||
      project.category === activeCategory
    )
  })


  return (

    <section id="portfolio" className="w-full bg-white">

      {/* ======================================
          PART 1: PORTFOLIO INTRODUCTION
          ====================================== */}

      <div className="max-w-7xl mx-auto px-5 lg:px-10 pt-20 lg:pt-24">

        <div className="max-w-3xl mx-auto text-center">

          <ScrollReveal direction="up" delay={50} duration={500}>

            <p className="text-[#e78625] uppercase tracking-widest font-bold text-sm mb-4">
            Our Work
          </p>

          </ScrollReveal>

          <ScrollReveal direction="up" delay={100} duration={600}>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#14213d] leading-tight mb-5">
            Ideas Into Reality.
          </h1>

          </ScrollReveal>

         <ScrollReveal direction="up" delay={200} duration={700}>

           <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
            Explore a selection of creative, printing, and branding
            projects. Every project represents an opportunity to
            turn an idea into something meaningful.
          </p>

         </ScrollReveal>

        </div>
      </div>


      {/* ======================================
          PART 2: CATEGORY FILTER BUTTONS
          ====================================== */}

      <div className="max-w-7xl mx-auto px-5 lg:px-10 pt-12">

        <ScrollReveal direction="up" delay={300} duration={800}>

          <div className="flex flex-wrap justify-center gap-3">

          {/* NOTE 5:
              We use map() to create a button for each category.
              Clicking a button updates activeCategory. */}

          {categories.map((category) => (

            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`
                px-5 py-3 rounded-full text-sm font-semibold
                transition-all duration-300
                ${
                  activeCategory === category
                    ? 'bg-[#e78625] text-white shadow-md'
                    : 'bg-[#f3f4f6] text-[#14213d] hover:bg-orange-100'
                }
              `}
            >
              {category}
            </button>

          ))}

        </div>

        </ScrollReveal>
      </div>


      {/* ======================================
          PART 3: PROJECT GALLERY
          ====================================== */}

      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-14 lg:py-16">

        {/* Responsive gallery:
            Mobile: 1 column
            Tablet: 2 columns
            Desktop: 3 columns */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {/* NOTE 6:
              We map over filteredProjects instead of projects.
              This is what makes the category filters work. */}

          {filteredProjects.map((project) => (

            <article
              key={project.id}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300"
            >

              {/* Project image */}
              <ScrollReveal direction="up" delay={50} duration={500}>

                <div className="relative h-64 sm:h-72 overflow-hidden bg-gray-100">

                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-[#14213d]/0 group-hover:bg-[#14213d]/20 transition-colors duration-300"></div>

                {/* Category label */}
                <span className="absolute top-4 left-4 bg-white text-[#14213d] text-xs font-bold px-4 py-2 rounded-full">
                  {project.category}
                </span>

                {/* Decorative icon */}
                <div className="absolute bottom-4 right-4 bg-[#e78625] text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight size={20} />
                </div>

              </div>


              </ScrollReveal>

             
{/* Project information */}

<ScrollReveal direction="up" delay={100} duration={600}>

  <div className="p-6">

    <h3 className="text-xl font-bold text-[#14213d] mb-3">
      {project.title}
    </h3>

    <p className="text-gray-600 text-sm leading-relaxed mb-4">
      {project.description}
    </p>

    {/* Project Price */}

    {project.Price && (
      <div className="border-t border-gray-100 pt-4 mt-3 flex items-center justify-between">

        <span className="text-sm font-medium text-gray-500">
          Price
        </span>

        <span className="text-lg font-bold text-[#e78625]">
          {project.Price}
        </span>

      </div>
    )}

  </div>

</ScrollReveal>

            </article>

          ))}

        </div>


        {/* NOTE 7:
            This message appears if a category has no projects. */}

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">

            <ImageIcon
              size={45}
              className="mx-auto text-gray-400 mb-4"
            />

            <h3 className="text-xl font-bold text-[#14213d] mb-2">
              No Projects Found
            </h3>

            <p className="text-gray-500">
              There are currently no projects in this category.
            </p>

          </div>
        )}

      </div>


      {/* ======================================
          PART 4: CONTACT CALL TO ACTION
          ====================================== */}

      <div className="max-w-7xl mx-auto px-5 lg:px-10 pb-20">

        <ScrollReveal direction="up" delay={50} duration={400}>

          <div className="bg-[#14213d] rounded-3xl p-8 sm:p-12 text-center">

          <ScrollReveal direction="up" delay={100} duration={500}>

            <p className="text-orange-300 uppercase tracking-widest text-sm font-bold mb-3">
            Have Something in Mind?
          </p>

          </ScrollReveal>

          <ScrollReveal direction="up" delay={200} duration={600}>

            <h2 className="text-white text-2xl sm:text-4xl font-extrabold mb-5">
            Let's Work on Your Next Project.
          </h2>

          </ScrollReveal>

          <ScrollReveal direction="up" delay={300} duration={700}>

            <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed mb-8">
            Whether you need printing, branding, or creative design,
            let's discuss your next project.
          </p>
          
          </ScrollReveal>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-[#e78625] hover:bg-[#cf741d] text-white px-7 py-4 rounded-md font-semibold transition-all duration-300"
          >
            Start a Project
            <ArrowUpRight size={19} />
          </Link>

        </div>
        </ScrollReveal>

      </div>

    </section>
  )
}
