
import { useState } from 'react'
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Globe,
} from 'lucide-react'

import { ScrollReveal } from './ScrollReveal'

export const Contact = () => {

  // Motek's WhatsApp number
  const whatsappNumber = '254729452960'

  // EDIT YOUR SOCIAL MEDIA LINKS AND HANDLES HERE
  const socialLinks = [
    {
      name: 'Facebook',
      handle: '@MotekInventions',
      url: 'https://www.facebook.com/YOUR_PAGE',
      icon: Facebook,
    },
    {
      name: 'Instagram',
      handle: '@MotekInventions',
      url: 'https://www.instagram.com/YOUR_USERNAME',
      icon: Instagram,
    },
    {
      name: 'LinkedIn',
      handle: 'Motek Inventions',
      url: 'https://www.linkedin.com/company/YOUR_PAGE',
      icon: Linkedin,
    },
  ]

  // Store the customer's form information
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })

  // Handle changes in the form fields
  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))
  }

  // Send the enquiry through WhatsApp
  const handleSubmit = (event) => {
    event.preventDefault()

    if (!/^\d{10,15}$/.test(whatsappNumber)) {
      alert('Please configure Motek Inventions WhatsApp number first.')
      return
    }

    // Prepare the customer's enquiry
    const whatsappMessage = `
Hello Motek Inventions!

I would like to make an enquiry.

CUSTOMER DETAILS

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

SERVICE REQUIRED

${formData.service}

PROJECT DETAILS

${formData.message}

Thank you.
    `

    // Convert the message into a URL-friendly format
    const encodedMessage = encodeURIComponent(whatsappMessage)

    // Create the WhatsApp URL
    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodedMessage}`

    // Open WhatsApp with the prepared message
    window.open(whatsappURL, '_blank', 'noopener,noreferrer')
  }

  return (
    <section
      id="contact"
      className="w-full bg-[#f8f9fc] py-20 px-5 sm:px-8 lg:px-16 scroll-mt-24"
    >

      {/* SECTION HEADING */}
      <div className="max-w-7xl mx-auto mb-14 text-center">

        <ScrollReveal direction="up">

          <span className="text-[#e78625] font-semibold uppercase tracking-[3px] text-sm">
            Get In Touch
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#14213d] mt-4">
            Let's Bring Your Ideas To Life
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mt-5 leading-relaxed">
            Have a printing, branding or graphic design project in mind?
            Send us an enquiry directly through WhatsApp.
          </p>

        </ScrollReveal>

      </div>

      {/* CONTACT CONTENT */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

        {/* LEFT: CONTACT INFORMATION */}
        <ScrollReveal direction="left">

          <div className="bg-[#14213d] text-white rounded-2xl p-8 sm:p-10 h-full">

            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              Contact Information
            </h3>

            <p className="text-gray-300 leading-relaxed mb-10">
              We are ready to help you with your printing,
              branding and creative design requirements.
            </p>

            <div className="space-y-8">

              {/* PHONE */}
              <div className="flex items-start gap-4">

                <div className="bg-[#e78625] p-3 rounded-lg">
                  <Phone size={22} />
                </div>

                <div>
                  <h4 className="font-semibold">Phone / WhatsApp</h4>
                  <p className="text-gray-300 text-sm mt-1">
                    +254 729 452 960 / +254 707 625 091
                  </p>
                </div>

              </div>

              {/* EMAIL */}
              <div className="flex items-start gap-4">

                <div className="bg-[#e78625] p-3 rounded-lg">
                  <Mail size={22} />
                </div>

                <div>
                  <h4 className="font-semibold">Email Address</h4>
                  <p className="text-gray-300 text-sm mt-1">
                    motekinventions@gmail.com
                  </p>
                </div>

              </div>

              {/* LOCATION */}
              <div className="flex items-start gap-4">

                <div className="bg-[#e78625] p-3 rounded-lg">
                  <MapPin size={22} />
                </div>

                <div>
                  <h4 className="font-semibold">Our Location</h4>
                  <p className="text-gray-300 text-sm mt-1 leading-relaxed">
                    Nairobi, Moi Avenue, Lake Turkana Business Center,
                    Opposite Smoothers Dishes, Shop G3.
                  </p>
                </div>

              </div>

            </div>

            {/* WHATSAPP INFORMATION */}
            <div className="mt-12 pt-8 border-t border-white/20">

              <div className="flex items-center gap-3 mb-3">

                <MessageCircle
                  className="text-[#e78625]"
                  size={25}
                />

                <h4 className="font-semibold text-lg">
                  Quick WhatsApp Enquiries
                </h4>

              </div>

              <p className="text-gray-300 text-sm leading-relaxed">
                Complete the enquiry form and we will open WhatsApp
                with your message ready to send.
              </p>

            </div>

            {/* SOCIAL MEDIA SECTION */}
            <div className="mt-10 pt-8 border-t border-white/20">

              <h4 className="font-semibold text-lg mb-5">
                Follow Us On Social Media
              </h4>

              <div className="space-y-5">

                {socialLinks.map((social, index) => {

                  const SocialIcon = social.icon

                  return (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 text-gray-300 hover:text-[#e78625] transition-colors duration-300"
                    >

                      <div className="bg-white/10 p-3 rounded-lg">
                        <SocialIcon size={21} />
                      </div>

                      <div>
                        <h5 className="font-semibold text-white">
                          {social.name}
                        </h5>

                        <p className="text-sm">
                          {social.handle}
                        </p>
                      </div>

                    </a>
                  )
                })}

              </div>

            </div>

          </div>

        </ScrollReveal>

        {/* RIGHT: WHATSAPP ENQUIRY FORM */}
        <ScrollReveal direction="right" delay={150}>

          <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-sm">

            <h3 className="text-2xl font-bold text-[#14213d] mb-2">
              Send Us An Enquiry
            </h3>

            <p className="text-gray-500 text-sm mb-8">
              Fill in your details and send your enquiry directly
              to our WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* FULL NAME */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#e78625] focus:ring-2 focus:ring-orange-100 transition"
                />

              </div>

              {/* EMAIL AND PHONE */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div>

                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#e78625] focus:ring-2 focus:ring-orange-100 transition"
                  />

                </div>

                <div>

                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+254..."
                    required
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#e78625] focus:ring-2 focus:ring-orange-100 transition"
                  />

                </div>

              </div>

              {/* SERVICE SELECTION */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Service Required
                </label>

                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#e78625] focus:ring-2 focus:ring-orange-100 transition bg-white"
                >

                  <option value="">Select a service</option>
                  <option value="General Printing">General Printing</option>
                  <option value="Graphic Design">Graphic Design</option>
                  <option value="Branding & Identity">Branding & Identity</option>
                  <option value="Large Format Printing">Large Format Printing</option>
                  <option value="Corporate Printing">Corporate Printing</option>
                  <option value="Promotional Products">Promotional Products</option>
                  <option value="Other">Other</option>

                </select>

              </div>

              {/* MESSAGE */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Tell us more about your project..."
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#e78625] focus:ring-2 focus:ring-orange-100 transition resize-none"
                />

              </div>

              {/* WHATSAPP SUBMIT BUTTON */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-[#e78625] hover:bg-orange-600 text-white py-4 rounded-lg font-semibold transition-colors"
              >

                <MessageCircle size={21} />

                Send Enquiry Through WhatsApp

                <Send size={18} />

              </button>

              <p className="text-xs text-gray-400 text-center">
                WhatsApp will open with your enquiry. Review it and
                press Send to contact Motek.
              </p>

            </form>

          </div>

        </ScrollReveal>

      </div>

    </section>
  )
}
