"use client";

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const page = () => {
  return (
   <div className="bg-gray-50 min-h-screen pt-24 pb-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            Contact Us
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            Have a question or need support?  
            Fill out the form and our team will get back to you shortly.
          </p>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-12">

          {/* Left: Contact Info */}
          <div className="bg-white rounded-xl shadow-md p-8 flex flex-col gap-6">
            <h2 className="text-xl font-semibold mb-2">Get in Touch</h2>

            <div className="flex items-start gap-4">
              <FaPhoneAlt className="text-xl mt-1" />
              <div>
                <p className="font-medium">Phone</p>
                <p className="text-gray-500">+880 1234 567 890</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaEnvelope className="text-xl mt-1" />
              <div>
                <p className="font-medium">Email</p>
                <p className="text-gray-500">support@shopzone.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-xl mt-1" />
              <div>
                <p className="font-medium">Address</p>
                <p className="text-gray-500">
                  123 Commerce Street, Dhaka, Bangladesh
                </p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-6 h-48 rounded-lg bg-gray-200 flex items-center justify-center text-gray-500">
              Google Map Here
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-xl font-semibold mb-6">Send a Message</h2>

            <form className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Full Name"
                className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-black resize-none"
              />

              <button
                type="submit"
                className="bg-black text-white py-3 rounded-md font-medium hover:opacity-90 transition"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  )
}

export default page
