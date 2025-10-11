import React from "react";
import { Instagram, Facebook, Youtube, Twitter, Sparkles, Palette } from "lucide-react";
 import { FaMedal } from 'react-icons/fa';
export default function ClientReviews() {
  return (
    <>
    <hr className="border-[#ffe9f0] h-2 bg-[#ffe9f0]" />
    <footer className="bg-white border-t  border-[#ffe9f0]  py-10">
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Left Section */}
        <div>
          <div className="flex items-center mb-3">
            <div className="bg-[#ff80a0] text-[20px] text-white font-semibold w-12 h-10 flex items-center justify-center  rounded-l-3xl rounded-r-3xl mr-2">
              PE
            </div>
            <h3 className="font-semibold text-gray-900 text-lg">Pentagram Expert</h3>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Elevating residential spaces with timeless, modern craftsmanship.
          </p>
         <div className="flex flex-wrap gap-2 mb-4">
  <button className="flex items-center gap-2 px-3 py-1 bg-[#f5c7d1] text-gray-700 text-xs rounded-full border border-pink-200">
    <FaMedal size={12} color="grey" />
    Featured Studio
  </button>
  <button className="flex items-center gap-2 px-3 py-1 bg-[#f5c7d1] text-gray-700 text-xs rounded-full border border-pink-200">
    <Sparkles size={12} /> Bespoke
  </button>
  <button className="flex items-center gap-2 px-3 py-1 bg-[#f5c7d1] text-gray-700 text-xs rounded-full border border-pink-200">
    <Palette size={12} /> Soft Pink Accents
  </button>
</div>

          
   <div className="flex w-max ">
  <input
    type="email"
    placeholder="Your email for design notes"
    className="flex-1 border border-gray-300 rounded-l-full px-4 py-2 text-sm focus:outline-none min-w-0"
  />
  <button className="bg-[#ff80a0] hover:bg-pink-400 text-white text-sm px-4 py-2 rounded-r-full flex-shrink-0">
    Subscribe
  </button>
</div>



        </div>

        {/* Middle Links */}
        <div className="grid grid-cols-3 gap-8 col-span-3">
          <div>
            <h4 className="text-gray-900 font-semibold text-sm mb-3">Explore</h4>
            <ul className="space-y-2 font-semibold text-gray-900 text-sm">
              <li>How It Works</li>
              <li>Services</li>
              <li>Projects</li>
              <li>Modular Journey</li>
              <li>Store</li>
            </ul>
          </div>
          <div>
            <h4 className="text-gray-900 font-semibold text-sm mb-3">Resources</h4>
            <ul className="space-y-2 text-gray-900 font-semibold text-sm">
              <li>Blog</li>
              <li>Magazine</li>
              <li>Calculators</li>
              <li>Testimonials</li>
              <li>Refer a Friend</li>
            </ul>
          </div>
          <div>
            <h4 className="text-gray-900 font-semibold text-sm mb-3">Company</h4>
            <ul className="space-y-2 text-gray-900 font-semibold text-sm">
              <li>About</li>
              <li>Team</li>
              <li>Careers</li>
              <li>Press Kit</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t text-[#ffe9f0] border-dotted max-w-7xl mx-auto mt-10 pt-6">
        </div>
      {/* Bottom Section */}
<div className="max-w-7xl px-5 mx-auto  flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
  {/* Left side: icons + copyright */}
  <div className="flex flex-col md:flex-row md:items-center gap-4">
    <div className="flex items-center space-x-3">
      {/* Social icons */}
      <div className="w-10 h-10 bg-[#f5c7d1] rounded-full flex items-center justify-center cursor-pointer">
        <Instagram size={20} className="text-gray-500" />
      </div>
      <div className="w-10 h-10 bg-[#f5c7d1] rounded-full flex items-center justify-center cursor-pointer">
        <Facebook size={20} className="text-gray-500" />
      </div>
      <div className="w-10 h-10 bg-[#f5c7d1] rounded-full flex items-center justify-center cursor-pointer">
        <Youtube size={20} className="text-gray-500" />
      </div>
      <div className="w-10 h-10 bg-[#f5c7d1] rounded-full flex items-center justify-center cursor-pointer">
        <Twitter size={20} className="text-gray-500" />
      </div>
    </div>
  </div>
  

  {/* Right side: button */}
  <button className="bg-[#ffe9f0] font-bold border border-[#ffe9f0] text-gray-700 text-l rounded-full px-4 ">
    Book a 30min consultation
  </button>
</div>


{/* Border line */}
<div className="border-t border-gray-200 max-w-7xl mx-auto mt-10 pt-6"></div>

{/* Container for copyright + tags */}
<div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 flex flex-col md:flex-row items-center md:justify-between gap-2">

  {/* Copyright */}
  <p className="text-[#9a7f8a] text-xs text-center md:text-left">
    © 2025 Pentagram Expert. All rights reserved. | Privacy Terms Cookies
  </p>

  {/* Tags Row */}
  <div className="flex flex-wrap gap-2 mt-2 md:mt-0 justify-center md:justify-end">
    <span className="bg-white border border-gray-200 text-gray-700 text-xs rounded-full px-3 py-1">
      Studio
    </span>
    <span className="bg-white border border-gray-200 text-gray-700 text-xs rounded-full px-3 py-1">
      Residential
    </span>
    <span className="bg-white border border-gray-200 text-gray-700 text-xs rounded-full px-3 py-1">
      Premium
    </span>
  </div>

</div>



    </footer>
    </>
  );
}