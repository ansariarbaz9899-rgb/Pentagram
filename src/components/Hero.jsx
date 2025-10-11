import React from "react";

const Hero = () => {
  return (
    <section className="w-full flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-16 md:py-24 bg-white">
      {/* Left Content */}
      <div className="hero-content w-full md:w-1/2 text-center md:text-left mb-10 md:mb-0">
        <p className="text-pink-200">INTERIOR DESIGN FOR UPSCALE HOMES</p>

        <h1 className="text-my-dark-gray text-5xl font-bold mb-5">
          Modern, elegant spaces crafted{" "}
          <span className="block font-normal text-my-dark-gray">around you</span>
        </h1>

        <p className="text-lg mb-8 font-bold text-custom-1">
          From modular kitchens to full-home makeovers, our award-winning
          <br /> designers bring your vision to life--on time and within budget.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-3 mb-6">
          <button className="px-4 py-2 rounded-xl bg-[#c1405d] text-[#222222] font-medium hover:bg-gray-300 transition">
            Book a Free Consultation
          </button>
          <button className="px-4 py-2 rounded-xl bg-[#f5c7d1] text-gray-800 font-medium hover:bg-gray-300 transition">
            Explore Projects
          </button>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap justify-center md:justify-start gap-2">
          <span className="bg-[#f5c7d1] rounded-2xl text-black text-sm px-2 py-1">
            1–4BHK
          </span>
          <span className="bg-[#f5c7d1] rounded-2xl text-black text-sm px-2 py-1">
            Modular Kitchen
          </span>
          <span className="bg-[#f5c7d1] rounded-2xl text-black text-sm px-2 py-1">
            Premium Finishes
          </span>
          <span className="bg-[#f5c7d1] rounded-2xl text-black text-sm px-2 py-1">
            Turnkey
          </span>
        </div>
      </div>

      {/* Right Image */}
      <div className="hero-image w-full md:w-1/2 flex justify-center">
        <img
          src="src/assets/Img/hero.jpg"
          alt="Hero"
          className="w-full rounded-xl shadow-lg hover:scale-105 hover:shadow-2xl transition-transform"
        />
      </div>
    </section>
  );
};

export default Hero;
