import React from 'react';
import headerImg from '../assets/header_img.png';
import NavBar from './NavBar';

const Header = () => {
  return (
    <div
      className="relative min-h-screen bg-cover bg-center w-full overflow-hidden"
      style={{ backgroundImage: `url(${headerImg})` }}
    >
      {/* Navbar */}
      <NavBar />

      {/* Dark overlay for readability */}
    

      {/* Centered Content */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4 sm:px-8 md:px-16 lg:px-32">
        <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-[82px] font-bold max-w-3xl leading-tight">
          Explore homes that fit your dreams
        </h2>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:gap-6">
          <a
            href="#Projects"
            className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition duration-300"
          >
            Projects
          </a>
          <a
            href="#Contact"
            className="border border-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition duration-300"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default Header;
