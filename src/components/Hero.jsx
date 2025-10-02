import React from "react";

const Hero = () => {
  return (
    <div className="relative overflow-x-hidden">
      {/* Background image */}
      <img
        className="w-full h-[550px] object-cover"
        style={{ backgroundColor: "rgb(23, 50, 77)" }}
        src=""
        alt=""
      />

      {/* Navbar */}
      <div
        style={{ backgroundColor: "rgb(23, 50, 77)" }}
        className="fixed top-0 left-0 w-full flex justify-between items-center px-10 py-5 z-50 "
      >
        {/* Left side - nav items */}
        <div className="flex space-x-8 text-white font-semibold">
          <a
            href="#"
            className="flex items-center space-x-1 hover:text-blue-400"
          >
            <span>About</span>
            <img src="https://mindsmapai.com/images/angle.svg" alt="" />
          </a>
          <a
            href="#"
            className="flex items-center space-x-1 hover:text-blue-400"
          >
            <span>Services</span>
            <img src="https://mindsmapai.com/images/angle.svg" alt="" />
          </a>
          <a
            href="#"
            className="flex items-center space-x-1 hover:text-blue-400"
          >
            <span>Solutions</span>
            <img src="https://mindsmapai.com/images/angle.svg" alt="" />
          </a>
          <a
            href="#"
            className="flex items-center space-x-1 hover:text-blue-400"
          >
            <span>Industries</span>
            <img src="https://mindsmapai.com/images/angle.svg" alt="" />
          </a>
          <a
            href="#"
            className="flex items-center space-x-1 hover:text-blue-400"
          >
            <span>Blog</span>
            <img src="https://mindsmapai.com/images/angle.svg" alt="" />
          </a>
        </div>

        {/* Right side - button */}
        <div>
          <button className="bg-blue-500 text-white px-5 py-2 rounded-xl hover:bg-blue-600 transition">
            Contact Us
          </button>
        </div>
      </div>

      {/* Overlay image */}
      <div className="absolute inset-0 flex justify-center items-center">
        <img
          src="https://mindsmapai.com/images/nlp-services-bg.svg"
          alt=""
          className="w-[60%] h-full pt-40"
        />
      </div>

      {/* Text ABOVE everything */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-6 z-20">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
          NLP Services and Custom Solutions
        </h1>
        <p className="text-lg md:text-xl max-w-2xl drop-shadow-md">
          Enable Your Business to Better Understand Human Language with NLP
          Services
        </p>
      </div>
    </div>
  );
};

export default Hero;
