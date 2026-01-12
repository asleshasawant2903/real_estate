import React from "react";
import logo_dark from "../assets/logo_dark.svg"; // ✅ imported SVG logo

const Footer = () => {
  return (
    <div
      className="pt-10 px-6 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden mt-11"
      id="Footer"
    >
      {/* Main Footer Container */}
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-start gap-10">
        
        {/* 1️⃣ Logo & Description */}
        <div className="w-full md:w-1/3 text-center">
          <img src={logo_dark} alt="Logo" className="w-32 mx-auto md:mx-0" />
          <p className="text-gray-300 mt-5 max-w-sm leading-relaxed mx-auto md:mx-0">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero aliquam eos nihil saepe,
            maiores iste culpa eaque inventore ex eum temporibus consectetur!
          </p>
        </div>

        {/* 2️⃣ Company Links */}
        <div className="w-full md:w-1/4 text-center md:text-left">
          <h2 className="text-white font-bold text-2xl mb-4">Company</h2>
          <ul className="text-gray-300 space-y-2">
            <li className="hover:text-white cursor-pointer transition">Home</li>
            <li className="hover:text-white cursor-pointer transition">About Us</li>
            <li className="hover:text-white cursor-pointer transition">Testimonials</li>
            <li className="hover:text-white cursor-pointer transition">Contact Us</li>
          </ul>
        </div>

        {/* 3️⃣ Subscribe Section */}
        <div className="w-full md:w-1/3 text-center md:text-left">
          <h2 className="text-white font-bold text-2xl mb-4">
            Subscribe To Our New Shelters
          </h2>
          <p className="text-gray-300 leading-relaxed mb-4 max-w-sm mx-auto md:mx-0">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique atque doloribus
            quisquam facere ipsam dolore aliquam corrupti rem eveniet, nihil, hic quod?
          </p>

          {/* Email Subscribe Box */}
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded-full sm:rounded-l-full sm:rounded-r-none focus:outline-none w-full sm:w-2/3 mb-3 sm:mb-0"
            />
            <button className="bg-blue-500 text-white px-6 py-2 rounded-full sm:rounded-l-none sm:rounded-r-full hover:bg-blue-600 transition w-full sm:w-auto">
              Subscribe
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Copyright Line */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Real Estate Co. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
