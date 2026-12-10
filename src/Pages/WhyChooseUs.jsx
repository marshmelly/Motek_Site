
import {
  Award,
  Lightbulb,
  Clock3,
  HeartHandshake,
  ArrowRight,
} from 'lucide-react'
import { ScrollReveal } from './ScrollReveal'

export const WhyChooseUs = () => {

  // NOTE 1:
  // This array controls the benefits displayed on the website.
  // You can change titles, descriptions, icons, and numbers.
  //
  // Each icon is imported from lucide-react.

  const benefits = [
    {
      title: 'Quality & Precision',
      description:
        'We pay attention to detail to ensure every project meets a professional standard.',
      icon: Award,
      number: '01',
    },
    {
      title: 'Creative Thinking',
      description:
        'We turn concepts into creative visuals that communicate your ideas effectively.',
      icon: Lightbulb,
      number: '02',
    },
    {
      title: 'Reliable Service',
      description:
        'We aim to provide a smooth experience from the initial enquiry to project completion.',
      icon: Clock3,
      number: '03',
    },
    {
      title: 'Customer Focus',
      description:
        'We work to understand each client and provide solutions that meet their needs.',
      icon: HeartHandshake,
      number: '04',
    },
  ]

  return (
    <section
      id="why-us"
      className="w-full bg-[#14213d] text-white py-20 lg:py-24"
    >

      {/* NOTE 2:
          This controls the maximum content width.
          mx-auto centres the content.
          px-5 adds space on the sides. */}
      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* SECTION HEADER */}
        <div className="max-w-3xl mb-14">

          <ScrollReveal delay={50} duration={200}>

            <p className="text-orange-300 uppercase tracking-widest font-bold text-sm mb-4">
            The Motek Difference
          </p>

          </ScrollReveal>


          <ScrollReveal delay={100} duration={300}>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-6">
            Why Choose
            <span className="text-[#e78625]"> Motek Inventions?</span>
          </h2>

          </ScrollReveal>

          <ScrollReveal delay={150} duration={400}>

            <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-2xl">
            We combine creativity, quality, and a customer-focused
            approach to deliver printing and branding solutions
            that help you stand out.
          </p>
          
          </ScrollReveal>

        </div>


        {/* NOTE 3:
            This is a responsive grid.
            Mobile  = 1 column
            Tablet  = 2 columns
            Desktop = 4 columns */}
        <ScrollReveal delay={200} duration={500}>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* NOTE 4:
              map() generates a benefit card for every
              object inside the benefits array. */}
          {benefits.map((benefit) => {

            // Extract the icon from the current object.
            const Icon = benefit.icon

            return (
              <div
                key={benefit.number}
                className="group relative bg-white/5 border border-white/10 rounded-2xl p-7 hover:bg-white/10 hover:border-[#e78625]/50 transition-all duration-300"
              >

                {/* Card number */}
                <span className="text-white/20 text-sm font-bold tracking-widest">
                  {benefit.number}
                </span>

                {/* Icon */}
                <div className="w-14 h-14 bg-[#e78625] rounded-xl flex items-center justify-center mt-6 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={28} className="text-white" />
                </div>

                {/* Card title */}
                <h3 className="text-xl font-bold mb-4">
                  {benefit.title}
                </h3>

                {/* Card description */}
                <p className="text-gray-300 text-sm leading-relaxed">
                  {benefit.description}
                </p>

              </div>
            )
          })}

        </div>

        </ScrollReveal>


        {/* NOTE 5:
            CTA = Call To Action.
            This encourages visitors to take the next step. */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-white/10 pt-10">

          <ScrollReveal delay={250} direction='left' duration={600}>

            <p className="text-gray-300 text-lg">
            Looking for a reliable creative and printing partner?
          </p>

          </ScrollReveal>

          <ScrollReveal delay={300} direction='right' duration={700}>

            <a
            href="/contact"
            className="inline-flex items-center gap-3 bg-[#e78625] hover:bg-[#cf741d] text-white px-7 py-4 rounded-md font-semibold transition-all duration-300"
          >
            Talk to Us
            <ArrowRight size={18} />
          </a>

          </ScrollReveal>

        </div>

      </div>
    </section>
  )
}
