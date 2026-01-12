import React, { useState } from "react";
import logo from "../assets/logo.svg";
import menu_icon from "../assets/menu_icon.svg";
import cross_icon from "../assets/cross_icon.svg";

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="absolute top-0 left-0 w-full z-10">
      <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent">
        <img src={logo} alt="Logo" />

        <ul className="text-white hidden md:flex gap-7">
          <li><a href="#Header" className="cursor-pointer hover:text-gray-400">Home</a></li>
        <li><a href="#About" className="cursor-pointer hover:text-gray-400">About</a></li>
          <li><a href="#projects" className="cursor-pointer hover:text-gray-400">Projects</a></li>
          <li><a href="#Testimonials" className="cursor-pointer hover:text-gray-400">Testimonials</a></li>
        </ul>

        <button className="hidden md:block bg-white text-black px-8 py-2 rounded-full">
          Sign Up
        </button>

        {/* Menu Icon (Mobile) */}
        <img
          src={menu_icon}
          alt="Menu"
          className="md:hidden w-7 cursor-pointer"
          onClick={() => setIsMenuOpen(true)}
        />
      </div>

      {/* MOBILE MENU */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-full bg-white transition-all duration-300 ease-in-out ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        } md:hidden`}
      >
        <div className="flex justify-end p-6 cursor-pointer">
          <img
            src={cross_icon}
            alt="Close"
            className="w-6"
            onClick={() => setIsMenuOpen(false)}
          />
        </div>

        <ul className="flex flex-col items-center gap-4 text-lg font-medium">
          <a href="#Header" onClick={() => setIsMenuOpen(false)} className="px-4 py-2 rounded-full inline-block">Home</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)} className="px-4 py-2 rounded-full inline-block">About</a>
          <a href="#projects" onClick={() => setIsMenuOpen(false)} className="px-4 py-2 rounded-full inline-block">Projects</a>
          <a href="#testimonials" onClick={() => setIsMenuOpen(false)} className="px-4 py-2 rounded-full inline-block">Testimonials</a>
        </ul>
      </div>
    </div>
  );
};

export default NavBar;
