import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-20 py-12">
      
      {/* Heading */}
      <div className="text-center mb-14">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl 
                       font-serif font-semibold text-neutral-900">
          Contact Us
        </h1>
        <p className="text-neutral-500 mt-3 
                      text-lg sm:text-xl md:text-2xl lg:text-2xl">
          We'd love to hear from you
        </p>
      </div>

      {/* Content */}
      <div className="flex flex-col lg:flex-row 
                      gap-10 lg:gap-16 
                      items-start">
        
        {/* Image (slightly bigger on laptop) */}
        <div className="w-full md:w-4/5 ">
          <img
            src={assets.contact_img}
            alt="Contact Forever"
            className="w-full h-auto rounded-2xl shadow-md object-cover"
          />
        </div>

        {/* Text (controlled width + better size) */}
        <div
          className="w-full lg:w-6/12 max-w-xl
                     space-y-5 text-neutral-700 leading-relaxed
                     text-base sm:text-lg md:text-xl lg:text-xl"
        >
          <p>
            Whether you’re curious about our products, need help with an order,
            or just want to share feedback — we’re always happy to hear from you.
            Your experience matters to us.
          </p>

          <p>
            <span className="font-semibold text-neutral-900">Address:</span>{" "}
            123 Forever Street, New Delhi — where ideas turn into great experiences.
          </p>

          <p>
            <span className="font-semibold text-neutral-900">Phone:</span>{" "}
            +91 98765 43210 — give us a call, we’re friendly (promise 😄)
          </p>

          <p>
            <span className="font-semibold text-neutral-900">Email:</span>{" "}
            support@forever.com — we reply faster than you expect.
          </p>

          <p>
            <span className="font-semibold text-neutral-900">Working Hours:</span>{" "}
            Monday to Saturday, 9:00 AM – 6:00 PM — because even superheroes need rest.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Contact
