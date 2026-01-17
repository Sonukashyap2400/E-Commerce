import React from "react";
import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <div className="">
      
      {/* GRID CONTAINER */}
      <div className="grid mx-auto  w-full lg:w-4/5 lg:min-h-4/6 lg:grid-cols-2 items-stretch border border-gray-300">

        {/* LEFT SIDE */}
        <div className="flex flex-col justify-center px-8 sm:px-12 lg:px-20 py-16 bg-white space-y-8">
          
          <div className="flex items-center gap-4">
            <span className="w-12 h-px bg-black"></span>
            <p className="text-sm tracking-widest font-medium">
              OUR BESTSELLERS
            </p>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl">
            Latest <br />
            <span className="text-rose-500">Arrivals</span>
          </h1>

          <div className="flex items-center gap-4 cursor-pointer group w-fit">
            <p className="text-sm font-semibold tracking-widest">
              SHOP NOW
            </p>
            <span className="w-12 h-px bg-black group-hover:w-20 transition-all"></span>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center bg-[#fde1d9]">
          <img
            src={assets.hero_img}
            alt="hero"
            className="h-full w-auto object-cover"
          />
        </div>

      </div>
    </div>
  );
};

export default Hero;
