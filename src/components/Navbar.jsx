
const Navbar = ({ scrollToHowItWorks }) => {

  return (
    <>
    <nav className=" bg-[#fbf8f9] flex justify-between items-center bg-my-light-pink px-12 py-4 sticky top-0 z-40">
  {/* Left nav links */}
  <ul className="flex gap-6 ">
    <li>
            <button
              onClick={scrollToHowItWorks}
              className="text-black hover:text-blue-500 px-3  rounded transition"
            >
              How It Works
            </button>
          </li>
    <li>
      <a href="#" className="text-black hover:text-blue-500 px-3 py-2 rounded transition">Design Ideas</a>
    </li>
    <li>
      <a href="#" className="text-black hover:text-blue-500 px-3 py-2 rounded transition">Services</a>
    </li>
    <li>
      <a href="#" className="text-black hover:text-blue-500 px-3 py-2 rounded transition">Projects</a>
    </li>
    <li>
      <a href="#" className="bg-[#ffe9f0] text-black px-3 py-2 rounded-md  border-gray-100">About Us</a>
    </li>
  </ul>

  {/* Right nav links */}
  <ul className="flex gap-3">
    <li>
      <a href="#" className=" text-black px-3 py-2  flex items-center gap-1 hover:bg-gray-100 transition">
        Consultation
      </a>
    </li>
    <li>
      <a href="#" className=" text-black px-3 py-2 pl-1 flex items-center gap-1 hover:bg-gray-100 transition">
        Testimonials
      </a>
    </li>
  </ul>
  
</nav>
<div className="w-full border-b border-pink-100 "></div>
<nav>
  {/* Secondary Options Bar */}
<div className="bg-white  b-1 px-6 py-2 flex justify-center items-center gap-4">
  <span className="bg-[#fff0f3] rounded-full cursor-pointer px-3 py-1 hover:bg-gray-100 transition">
    Offerings
  </span>
  <span className=" bg-[#fff0f3] cursor-pointer px-3 py-1 hover:bg-gray-100 rounded-full transition">
    Price Calculator
  </span>
  <span className=" bg-[#fff0f3] cursor-pointer px-3 py-1 hover:bg-gray-100 rounded-full transition">
    Modular Journey
  </span>
  <span className=" bg-[#fff0f3] cursor-pointer px-3 py-1 hover:bg-gray-100 rounded-full transition">
    Refer a Friend
  </span>
  <span className=" bg-[#fff0f3]  cursor-pointer px-3 py-1 hover:bg-gray-100 rounded-full transition">
    Magazine
  </span>
</div>

</nav>
 <div className="w-full border-b-2 border-pink-100 "></div>
</>
  );
};

export default Navbar;
