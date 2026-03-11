import React from "react";
import { assets } from "../assets/assets";

const Header = () => {
  return (
    <div className="bg-primary rounded-lg px-6 md:px-10 lg:px-20 mt-6">
      
      <div className="flex flex-col md:flex-row items-center min-h-[500px]">
        
        {/* LEFT */}
        <div className="md:w-1/2 flex flex-col gap-6 text-white">
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight">
            Book Appointment <br /> With Trusted Doctors
          </h1>

          <div className="flex items-center gap-4 text-sm font-light">
            <img
              src={assets.group_profiles}
              className="w-28"
              alt=""
            />
            <p>
              Simply browse through our extensive list of trusted doctors,
              <br className="hidden sm:block" />
              schedule your appointment hassle-free.
            </p>
          </div>

          <a
            href="#speciality"
            className="flex items-center gap-2 bg-white text-gray-600 px-6 py-3 rounded-full text-sm w-fit hover:scale-105 transition"
          >
            Book Appointment
            <img src={assets.arrow_icon} className="w-3" alt="" />
          </a>
        </div>

        {/* RIGHT */}
        <div className="md:w-1/2 flex justify-end items-end">
          <img
            src={assets.header_img}
            className="w-full max-w-md"
            alt=""
          />
        </div>

      </div>
    </div>
  );
};

export default Header;
