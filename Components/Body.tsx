'use client'

import { number } from 'framer-motion';
import React from 'react'
import SlotCounter from 'react-slot-counter';
import { motion } from 'framer-motion';

const Body = () => {
  return (
    <section className="w-full">

      {/* HERO */}
      <div
        className="
          relative
          flex
          items-center
          md:min-h-screen
          bg-no-repeat
          bg-cover
          bg-center
          md:bg-[url('/pictures/cover.png')]
        "
      >
        <img
  src="/pictures/Vector.png"
  className="hidden md:block absolute top-20 right-10 w-20 opacity-70"
/>

        <img
  src="/pictures/Vector.png"
  className="hidden md:block absolute top-40 md:right-95 xl:right-130 w-15 opacity-70"
/>
        {/* Content */}
        <div
          className="
            flex
            flex-col
            justify-center
            px-6
            md:px-20
            
            md:py-0
            max-w-xl
          "
        >
          <h1 className="text-xl md:text-3xl lg:text-4xl font-extrabold text-gray-800 leading-snug mb-6">
            FIND CLOTHES <br />
            THAT MATCHES <br />
            YOUR STYLE
          </h1>

          <p className="text-gray-600 text-sm md:text-base mb-8">
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of style.
          </p>

          <button className="w-52 bg-gray-900 hover:bg-gray-700 transition text-white py-3 rounded-2xl mb-10">
            Shop Now
          </button>

          {/* STATS */}
          <div
            className="
              flex
              flex-col
              md:flex-row
              divide-y
              md:divide-y-0
              md:divide-x
              divide-gray-300
            "
          >
            <div className="py-4 md:px-6 text-center md:text-left">
              <h2 className="text-2xl font-bold text-black">
                <SlotCounter value={320} duration={4} />+
              </h2>
              <p className="text-gray-500 text-sm">International Brands</p>
            </div>

            <div className="py-4 md:px-6 text-center md:text-left">
              <h2 className="text-2xl font-bold text-black">
                <SlotCounter value={2040} duration={4} />+
              </h2>
              <p className="text-gray-500 text-sm">High-Quality Products</p>
            </div>

            <div className="py-4 md:px-6 text-center md:text-left">
              <h2 className="text-2xl font-bold text-black">
                <SlotCounter value={3024} duration={4} />+
              </h2>
              <p className="text-gray-500 text-sm">Happy Customers</p>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE IMAGE */}
      <div className='relative'>

                <img
  src="/pictures/Vector.png"
  className="absolute top-10 right-5 w-10 opacity-70"
/>

        <img
  src="/pictures/Vector.png"
  className="absolute top-40  left-6 w-7 opacity-70"
/>

      <img
        src="/pictures/cover2.png"
        alt="cover"
        className="w-full md:hidden"
        />
        </div>


           <div className="overflow-hidden w-full bg-gray-100 py-4">
      <motion.div
        className="flex gap-16 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          repeatType: "loop",
          duration: 20,
          ease: "linear",
        }}
      >
        {[
          "Nike",
          "Adidas",
          "Puma",
          "Zara",
          "H&M",
          "Nike",
          "Adidas",
          "Puma",
          "Zara",
          "H&M",
          "Nike",
          "Adidas",
          "Puma",
          "Zara",
          "H&M",
          "Nike",
          "Adidas",
          "Puma",
          "Zara",
          "H&M",
        ].map((brand, i) => (
          <span
            key={i}
            className="text-sm md:text-lg font-semibold text-gray-700"
          >
            {brand}
          </span>
        ))}
      </motion.div>
    </div>
    </section>
  )
}

export default Body
