import React from "react";
import brandImg from "../assets/brand_img.png";

const About = () => {
  return (
    <div
      id="About"
      className="flex flex-col items-center justify-center container mx-auto px-6 py-14 md:px-20 lg:px-32 w-full overflow-hidden"
    >
      {/* Heading */}
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">
        About{" "}
        <span className="underline underline-offset-4 decoration-1 under font-light">
          OUR BRAND
        </span>
      </h1>
      <p className="text-gray-500 max-w-xl text-center mb-8">
        Passionate About Properties, Dedication to Your Vision
      </p>

      {/* ✅ Reduced horizontal gap */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-3 md:gap-6">
        
        {/* 🖼️ Image Section */}
        <div className="flex justify-center md:justify-end w-full md:w-1/2 pr-8">
  <img
    src={brandImg}
    className="w-full max-w-sm mt-7 sm:max-w-md md:max-w-lg rounded-lg"
    alt="Brand"
  />
</div>


        {/* 📄 Text Section */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left text-gray-600 w-full md:w-1/2">
          
          {/* ✅ Reduced gap between stats */}
         <div className="grid grid-cols-2 gap-0 sm:gap-1 w-full mt-11">
  <div>
    <p className="text-5xl mt-6 font-medium text-gray-800">10+</p>
    <p>Years of Excellence</p>
  </div>

  <div>
    <p className="text-5xl mt-6 font-medium text-gray-800">500+</p>
    <p>Happy Clients</p>
  </div>

  <div>
    <p className="text-5xl mt-4 font-medium text-gray-800">120+</p>
    <p>Projects Completed</p>
  </div>

  <div>
    <p className="text-5xl mt-4 font-medium text-gray-800">15+</p>
    <p>Team Members</p>
  </div>

  <p className="col-span-2 mt-3 text-gray-500 leading-relaxed text-sm sm:text-base">
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias
    quibusdam incidunt expedita. Voluptates officia, id quibusdam, unde
    cumque eaque consequatur beatae eligendi ducimus facere non quidem
    illum fuga molestias odio voluptatum necessitatibus nulla? Lorem
    ipsum dolor, sit amet consectetur adipisicing elit. Cum animi,
    impedit repellendus nesciunt praesentium natus rerum nisi, est,
    aperiam nam saepe rem?
  </p>

  <div className="col-span-2 flex justify-center md:justify-start mt-4">
    <button className="bg-blue-100 text-blue-600 font-semibold px-6 py-2 rounded-full border border-blue-400 shadow-sm hover:bg-blue-200 transition-all">
      Learn More
    </button>
  </div>
</div>

        </div>

      </div>
    </div>
  );
};

export default About;
