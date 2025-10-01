import React from 'react';

const Hero = () => {


  return (
   <section className=" w-full flex flex-col md:flex-row items-center justify-between px-12 md:px-20 py-24 bg-white">

  <div className=" hero-content max-w-full md:max-w-1/2 text-center md:text-left">
    <p className='text-pink-200'>INTERIOR DESIGN FOR UPSCALE HOMES</p>
    <h1 className=" text-my-dark-gray text-5xl font-bold mb-5">Modern, elegant spaces crafted  <span className="block font-normal text-my-dark-gray">around you</span></h1>
    <p className="text-lg mb-8 font-bold text-custom-1">From modular kitchens to full-home makeovers, our award-winning  <br/> designers bring your vision to life--on time and within budget.</p>
    <div className="text-center space-y-4">
  
  <div className="flex justify-left gap-3">
    <button className="px-4 py-2 rounded-xl bg-[#ff80a0] text-black font-medium hover:bg-gray-300 transition">
      Book a Free Consultation
    </button>
    <button className="px-4 py-2 rounded-xl bg-[#fff0f3] text-gray-800 font-medium hover:bg-gray-300 transition">
      Explore Projects
    </button>
  </div>

  
  <div className="flex  justify-left gap-4 ">
    <span className='bg-[#fff0f3] rounded-2xl text-black text-sm pt-1 pb-1 pl-2 pr-2' >1–4BHK</span>
    
    <span className='bg-[#fff0f3] rounded-2xl text-black text-sm pt-1 pb-1 pl-2 pr-2'>Modular Kitchen</span>
    
    <span className='bg-[#fff0f3] rounded-2xl text-black text-sm pt-1 pb-1 pl-2 pr-2'>Premium Finishes</span>
    
    <span className='bg-[#fff0f3] rounded-2xl text-black text-sm pt-1 pb-1 pl-2 pr-2'> Turnkey </span>
  </div>
</div>
    
  </div>
  <div className="hero-image max-w-full md:max-w-1/2 pr-15">
    <img src="src/assets/hero.jpg" alt="Hero" className="w-full rounded-xl shadow-lg hover:scale-105 hover:shadow-2xl transition-transform" />
  </div>
  

</section>

  );
};

export default Hero;
