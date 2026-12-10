
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";
import { ArrowUp } from "lucide-react";
import motekWhite from '../assets/MotekWhite.png'

export const Footer = () => {

  // Navigation links to homepage sections
  const quickLinks = [
    { name: 'Home', link: '#home' },
    { name: 'About Us', link: '#about' },
    { name: 'Services', link: '#services' },
    { name: 'Our Work', link: '#portfolio' },
    { name: 'Testimonials', link: '#testimonials' },
    { name: 'Contact', link: '#contact' },
  ]

  // Services displayed in the footer
  const services = [
    'General Printing',
    'Graphic Design',
    'Branding & Identity',
    'Large Format Printing',
    'Corporate Printing',
  ]

  // Get the current year automatically
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#14213d] text-white pt-16 pb-6 px-5 sm:px-8 lg:px-16">

      <div className="max-w-7xl mx-auto">

        {/* Main footer columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-12">

          {/* Column 1: Brand information */}
          <div>

            <a href="#home" aria-label="Motek Inventions home">
              <img
                src={motekWhite}
                alt="Motek Inventions"
                className="w-36 object-contain mb-6"
              />
            </a>

            <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
              Bringing your ideas to life through creative design,
              quality printing and professional branding solutions.
            </p>

            {/* Social media links */}
            <div className="flex gap-3 mt-6">

              <a
                href="https://www.facebook.com/motekinventions/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook - add official link"
                className="bg-white/10 hover:bg-[#e78625] p-3 rounded-full transition-colors"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://www.instagram.com/_motek_inventions_/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram - add official link"
                className="bg-white/10 hover:bg-[#e78625] p-3 rounded-full transition-colors"
              >
                <FaInstagram />
              </a>

              <a
                href="https://www.tiktok.com/@motek_inventions"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok - add official link"
                className="bg-white/10 hover:bg-[#e78625] p-3 rounded-full transition-colors"
              >
                <FaTiktok />
              </a>

            </div>

          </div>

          {/* Column 2: Quick links */}
          <div>

            <h3 className="text-lg font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-3">

              {quickLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.link}
                    className="text-gray-300 hover:text-[#e78625] text-sm transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}

            </ul>

          </div>

          {/* Column 3: Services */}
          <div>

            <h3 className="text-lg font-bold mb-6">
              Our Services
            </h3>

            <ul className="space-y-3">

              {services.map((service) => (
                <li
                  key={service}
                  className="text-gray-300 text-sm"
                >
                  {service}
                </li>
              ))}

            </ul>

          </div>

          {/* Column 4: Location */}
          <div>

            <h3 className="text-lg font-bold mb-6">
              Find Us
            </h3>

            <p className="text-gray-300 text-sm leading-relaxed">
              Nairobi, Moi Avenue, Lake Turkana Business Center, Opposite Smoothers Dishes, Shop G3.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-[#e78625] font-semibold text-sm mt-5 hover:gap-3 transition-all"
            >
              Get In Touch
              <ArrowUp size={16} className="rotate-45" />
            </a>

          </div>

        </div>

        {/* Footer bottom */}
        <div className="border-t border-white/15 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-gray-400 text-sm text-center">
            © {currentYear} Motek Inventions. All rights reserved.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-gray-300 hover:text-[#e78625] text-sm transition-colors"
          >
            Back to Top
            <ArrowUp size={17} />
          </a>

        </div>

      </div>

    </footer>
  )
}
