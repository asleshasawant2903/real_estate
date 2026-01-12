import React from 'react';
import profile_img_1 from '../assets/profile_img_1.png';
import profile_img_2 from '../assets/profile_img_2.png';
import profile_img_3 from '../assets/profile_img_3.png';
import star_icon from '../assets/star_icon.svg';

const Testimonials = () => {
  return (
    <div
      id="Testimonials"
      className="flex flex-col items-center justify-center container mx-auto px-6 py-14 md:px-20 lg:px-32 w-full overflow-hidden"
    >
      <div>
        <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">
          Customer{" "}
          <span className="underline underline-offset-4 decoration-1 under font-light">
            Testimonials
          </span>
        </h1>
        <p className="text-gray-500 max-w-xl text-center mb-8">
          Passionate About Properties, Dedication to Your Vision
        </p>
      </div>

      {/* card */}
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
  {/* Card 1 */}
        <div className="bg-white rounded-2xl shadow-md p-6 md:p-8 text-center hover:shadow-lg transition hover:border-blue-500 border-2">
          <img
            src={profile_img_1}
            alt="Profile"
            className="w-20 h-20 mx-auto rounded-full mb-4"
          />
          <h2 className="text-lg font-semibold text-gray-800">Donal Trump</h2>
          <p className="text-gray-500 mb-2">Marketing Expert</p>
          <div className="flex justify-center gap-1 mb-4">
            <img src={star_icon} alt="Star" className="w-5 h-5" />
            <img src={star_icon} alt="Star" className="w-5 h-5" />
            <img src={star_icon} alt="Star" className="w-5 h-5" />
            <img src={star_icon} alt="Star" className="w-5 h-5" />
            <img src={star_icon} alt="Star" className="w-5 h-5" />
          </div>
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit.
            Perferendis magni error quibusdam ipsam quisquam laborum minus dolor,
            deserunt quos reprehenderit voluptatibus quo.
          </p>
        </div>


 <div className="bg-white rounded-2xl shadow-md p-6 md:p-8 text-center hover:shadow-lg transition hover:border-blue-500 border-2">
          <img
            src={profile_img_2}
            alt="Profile"
            className="w-20 h-20 mx-auto rounded-full mb-4"
          />
          <h2 className="text-lg font-semibold text-gray-800">Donal Trump</h2>
          <p className="text-gray-500 mb-2">Marketing Expert</p>
          <div className="flex justify-center gap-1 mb-4">
            <img src={star_icon} alt="Star" className="w-5 h-5" />
            <img src={star_icon} alt="Star" className="w-5 h-5" />
            <img src={star_icon} alt="Star" className="w-5 h-5" />
            <img src={star_icon} alt="Star" className="w-5 h-5" />
            <img src={star_icon} alt="Star" className="w-5 h-5" />
          </div>
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit.
            Perferendis magni error quibusdam ipsam quisquam laborum minus dolor,
            deserunt quos reprehenderit voluptatibus quo.
          </p>
        </div>


 <div className="bg-white rounded-2xl shadow-md p-6 md:p-8 text-center hover:shadow-lg transition hover:border-blue-500 border-2">
          <img
            src={profile_img_3}
            alt="Profile"
            className="w-20 h-20 mx-auto rounded-full mb-4"
          />
          <h2 className="text-lg font-semibold text-gray-800">Donal Trump</h2>
          <p className="text-gray-500 mb-2">Marketing Expert</p>
          <div className="flex justify-center gap-1 mb-4">
            <img src={star_icon} alt="Star" className="w-5 h-5" />
            <img src={star_icon} alt="Star" className="w-5 h-5" />
            <img src={star_icon} alt="Star" className="w-5 h-5" />
            <img src={star_icon} alt="Star" className="w-5 h-5" />
            <img src={star_icon} alt="Star" className="w-5 h-5" />
          </div>
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit.
            Perferendis magni error quibusdam ipsam quisquam laborum minus dolor,
            deserunt quos reprehenderit voluptatibus quo.
          </p>
        </div>
      </div>


      
    </div>
  );
};

export default Testimonials;
