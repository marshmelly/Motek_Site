
import { Quote, ArrowRight } from 'lucide-react'
import { ScrollReveal } from './ScrollReveal'

export const Testimonials = () => {

  // NOTE 1:
  // This array stores testimonials.
  //
  // IMPORTANT:
  // The content below is placeholder content.
  // Replace it with genuine customer feedback before publishing.
  //
  // Do not use invented names or fake reviews.

  const testimonials = [
    {
      id: 1,
      quote:
        'We loved how Motek Inventions handled our project from start to finish. Their team was professional, creative, and delivered exactly what we needed. They are our reliable branding partners',
      name: 'Mimosa Homes LTD',
      role: 'Real Estate Company',
    },
    {
      id: 2,
      quote:
        'Once we started working with Motek Inventions, we knew we had made the right choice. Their attention to detail and commitment to excellence set them apart.',
      name: 'Brenda Musyoka',
      role: 'Corporate Client',
    },
    {
      id: 3,
      quote:
        'They truly understand our brand and deliver exceptional results every time. We are grateful to have them as our design partners.',
      name: 'Jesse James',
      role: 'Marketing Director',
    },
  ]

  return (
    <section
      id="testimonials"
      className="w-full bg-[#f8f9fc] py-20 lg:py-24"
    >

      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* =====================================
            PART 1: SECTION HEADER
            ===================================== */}

        <div className="text-center max-w-3xl mx-auto mb-14">

        <ScrollReveal delay={100} duration={300}>

            <p className="text-[#e78625] uppercase tracking-widest font-bold text-sm mb-4">
            Client Experiences
          </p>

        </ScrollReveal>

          <ScrollReveal delay={200} duration={400}>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#14213d] leading-tight mb-5">
            What Our Clients Say
          </h2>

          </ScrollReveal>

          <ScrollReveal delay={300} duration={500}>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
            We value every client and every project. Here's where
            we showcase feedback from people we've had the
            opportunity to work with.
          </p>

          </ScrollReveal>

        </div>


        {/* =====================================
            PART 2: TESTIMONIAL CARDS
            ===================================== */}

        {/* NOTE 2:
            grid-cols-1 = one card per row on mobile
            md:grid-cols-2 = two cards per row on tablet
            lg:grid-cols-3 = three cards per row on desktop */}

        <ScrollReveal delay={400} duration={600}>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

          {testimonials.map((testimonial) => (

            <article
              key={testimonial.id}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >

              {/* Decorative quotation icon */}
              <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-6">

                <Quote
                  size={26}
                  className="text-[#e78625]"
                />

              </div>


              {/* NOTE 3:
                  blockquote is an HTML element used for quoted content.
                  It is more semantically appropriate than a generic div. */}

              <blockquote className="flex-1">

                <p className="text-gray-600 leading-relaxed text-base">
                  "{testimonial.quote}"
                </p>

              </blockquote>


              {/* =====================================
                  PART 3: CLIENT INFORMATION
                  ===================================== */}

              <div className="mt-8 pt-6 border-t border-gray-100 flex items-center gap-4">

                {/* NOTE 4:
                    This is a placeholder avatar.
                    We can replace it with a real client's photo
                    later, provided the client gives permission. */}

                <div className="w-12 h-12 rounded-full bg-[#14213d] flex items-center justify-center text-white font-bold shrink-0">
                  {testimonial.name.charAt(0)}
                </div>

                <div>

                  <h3 className="font-bold text-[#14213d] text-sm">
                    {testimonial.name}
                  </h3>

                  <p className="text-gray-500 text-xs mt-1">
                    {testimonial.role}
                  </p>

                </div>

              </div>

            </article>

          ))}

        </div>

        </ScrollReveal>


        {/* =====================================
            PART 4: CONTACT CTA
            ===================================== */}

        <div className="text-center mt-14">

         <ScrollReveal delay={500} duration={700}>

           <p className="text-[#14213d] font-semibold mb-5">
            Ready to experience our services?
          </p>


         </ScrollReveal>
          
          <ScrollReveal delay={600} duration={800}>

            <a
            href="/contact"
            className="inline-flex items-center gap-3 bg-[#e78625] hover:bg-[#cf741d] text-white px-7 py-4 rounded-md font-semibold transition-all duration-300"
          >
            Start Your Project
            <ArrowRight size={18} />
          </a>
          
          </ScrollReveal>

        </div>

      </div>
    </section>
  )
}
