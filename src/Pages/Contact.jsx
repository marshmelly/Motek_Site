
import { useState } from 'react'
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react'

import { ScrollReveal } from './ScrollReveal'

export const Contact = () => {

  // Motek's WhatsApp number
  const whatsappNumber = '254729452960'

  // Store customer's form information
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })

  // Handle changes in form fields
  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))
  }

  // Send enquiry through WhatsApp
  const handleSubmit = (event) => {
    event.preventDefault()

    if (!/^\d{10,15}$/.test(whatsappNumber)) {
      alert('Please configure Motek Inventions WhatsApp number first.')
      return
    }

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

    const encodedMessage = encodeURIComponent(whatsappMessage)

    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodedMessage}`

    window.open(whatsappURL, '_blank', 'noopener,noreferrer')
  }

  return (
    <section
      id="contact"
      className="w-full bg-[#f8f9fc] py-20 px-5 sm:px-8 lg:px-16 scroll-mt-24"
    >

      {/* Section heading */}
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

      {/* Contact content */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

        {/* LEFT: Contact information */}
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

              {/* Phone */}
              <div className="flex items-start gap-4">

                <div className="bg-[#e78625] p-3 rounded-lg">
                  <Phone size={22} aria-hidden="true" />
                </div>

                <div>
                  <h4 className="font-semibold">Phone / WhatsApp</h4>
                  <p className="text-gray-300 text-sm mt-1">
                    +254 729 452 960 / +254 707 625 091
                  </p>
                </div>

              </div>

              {/* Email */}
              <div className="flex items-start gap-4">

                <div className="bg-[#e78625] p-3 rounded-lg">
                  <Mail size={22} aria-hidden="true" />
                </div>

                <div>
                  <h4 className="font-semibold">Email Address</h4>
                  <p className="text-gray-300 text-sm mt-1">
                    motekinventionsltd@gmail.com
                  </p>
                </div>

              </div>

              {/* Location */}
              <div className="flex items-start gap-4">

                <div className="bg-[#e78625] p-3 rounded-lg">
                  <MapPin size={22} aria-hidden="true" />
                </div>

                <div>
                  <h4 className="font-semibold">Our Location</h4>
                  <p className="text-gray-300 text-sm mt-1">
                    Nairobi, Moi Avenue, Lake Turkana Business Center,
                    Opposite Smoothers Dishes, Shop G3.
                  </p>
                </div>

              </div>

            </div>

            {/* WhatsApp information */}
            <div className="mt-12 pt-8 border-t border-white/20">

              <div className="flex items-center gap-3 mb-3">
                <MessageCircle
                  className="text-[#e78625]"
                  size={25}
                  aria-hidden="true"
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

          </div>

        </ScrollReveal>

        {/* RIGHT: WhatsApp enquiry form */}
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

              {/* Full name */}
              <div>

                <label
                  htmlFor="customer-name"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Full Name <span className="text-[#e78625]">*</span>
                </label>

                <input
                  id="customer-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#e78625] focus:ring-2 focus:ring-orange-100 transition"
                />

              </div>

              {/* Email and phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div>

                  <label
                    htmlFor="customer-email"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Email Address <span className="text-[#e78625]">*</span>
                  </label>

                  <input
                    id="customer-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#e78625] focus:ring-2 focus:ring-orange-100 transition"
                  />

                </div>

                <div>

                  <label
                    htmlFor="customer-phone"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Phone Number <span className="text-[#e78625]">*</span>
                  </label>

                  <input
                    id="customer-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+254..."
                    autoComplete="tel"
                    required
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#e78625] focus:ring-2 focus:ring-orange-100 transition"
                  />

                </div>

              </div>

              {/* Service selection */}
              <div>

                <label
                  htmlFor="service"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Service Required <span className="text-[#e78625]">*</span>
                </label>

                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#e78625] focus:ring-2 focus:ring-orange-100 transition bg-white"
                >

                  <option value="" disabled>
                    Select a service
                  </option>

                  <option value="General Printing">
                    General Printing
                  </option>

                  <option value="Graphic Design">
                    Graphic Design
                  </option>

                  <option value="Branding & Identity">
                    Branding & Identity
                  </option>

                  <option value="Large Format Printing">
                    Large Format Printing
                  </option>

                  <option value="Corporate Printing">
                    Corporate Printing
                  </option>

                  <option value="Promotional Products">
                    Promotional Products
                  </option>

                  <option value="Other">
                    Other
                  </option>

                </select>

              </div>

              {/* Message */}
              <div>

                <label
                  htmlFor="customer-message"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Your Message <span className="text-[#e78625]">*</span>
                </label>

                <textarea
                  id="customer-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Tell us more about your project..."
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#e78625] focus:ring-2 focus:ring-orange-100 transition resize-none"
                />

              </div>

              {/* WhatsApp submit button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-[#e78625] hover:bg-orange-600 text-white py-4 rounded-lg font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#e78625] focus:ring-offset-2"
              >

                <MessageCircle size={21} aria-hidden="true" />

                Send Enquiry Through WhatsApp

                <Send size={18} aria-hidden="true" />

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
