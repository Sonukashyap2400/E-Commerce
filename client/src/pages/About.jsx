import React from 'react'
import { assets } from '../assets/assets'
import Title from '../components/Title'

const About = () => {
  return (
    <div className="px-4 sm:px-8 lg:px-20 py-12">
      
      {/* ABOUT US */}
      <div className=" flex font-semibold text-gray-500  justify-center mb-8 text-5xl">
      About Us
      </div>

      <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center mb-20">
        
        {/* Image */}
        <div className="w-full lg:w-1/2">
          <img
            src={assets.about_img}
            alt="About Forever"
            className="w-full h-auto rounded-2xl shadow-md object-cover"
          />
        </div>

        {/* Content */}
        <div className="w-full lg:w-1/2 text-neutral-700 space-y-5 text-base sm:text-4xl leading-relaxed">
          <p>
            Forever was born out of a passion for innovation and a desire to
            revolutionize the way people shop online. Our journey began with a
            simple idea: to provide a platform where customers can easily
            discover, explore, and purchase a wide range of products from the
            comfort of their homes.
          </p>

          <p>
            Since our inception, we've worked tirelessly to curate a diverse
            selection of high-quality products that cater to every taste and
            preference. From fashion and beauty to electronics and home
            essentials, we offer an extensive collection sourced from trusted
            brands and suppliers.
          </p>

          <div>
            <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mb-2">
              OUR MISSION
            </h3>
            <p>
              Our mission at Forever is to empower customers with choice,
              convenience, and confidence. We're dedicated to providing a
              seamless shopping experience that exceeds expectations, from
              browsing and ordering to delivery and beyond.
            </p>
          </div>
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className="mb-12">
        <Title text1={"WHY CHOOSE"} text2={"US"} />
      </div>

     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
  
  {/* Card 1 */}
  <div className="border border-neutral-200 rounded-2xl p-6 hover:shadow-lg transition">
    <h4 className="font-semibold text-xl text-neutral-900 mb-3">
      Quality Assurance
    </h4>
    <p className="text-neutral-600 text-lg leading-relaxed">
      We meticulously select and vet each product to ensure it meets our
      stringent quality standards.
    </p>
  </div>

  {/* Card 2 */}
  <div className="border border-neutral-200 rounded-2xl p-6 hover:shadow-lg transition">
    <h4 className="font-semibold text-xl text-neutral-900 mb-3">
      Convenience
    </h4>
    <p className="text-neutral-600 text-lg leading-relaxed">
      With our user-friendly interface and hassle-free ordering process,
      shopping has never been easier.
    </p>
  </div>

  {/* Card 3 */}
  <div className="border border-neutral-200 rounded-2xl p-6 hover:shadow-lg transition">
    <h4 className="font-semibold text-xl text-neutral-900 mb-3">
      Exceptional Customer Service
    </h4>
    <p className="text-neutral-600 text-lg leading-relaxed">
      Our team of dedicated professionals is here to assist you the way,
      ensuring your satisfaction is our top priority.
    </p>
  </div>

</div>

    </div>
  )
}

export default About
