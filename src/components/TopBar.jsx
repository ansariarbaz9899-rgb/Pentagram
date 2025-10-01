import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch} from '@fortawesome/free-solid-svg-icons';
import { UserIcon } from '@heroicons/react/24/outline';
const TopBar = () => {
  return (
    <div className="flex justify-between items-center bg-white  px-14 py-2  mt-3  z-50">
  {/* Left: PE logo */}
  <div className="flex items-center">
    <span className="bg-[#ff80a0] text-gray-700 px-2 py-1 rounded-xl font-bold mr-2">PE</span>
    <span className="text-gray-800 font-semibold">Pentagram Expert</span>
  </div>

  {/* Right options */}
  <div className="flex items-center gap-2">
    <div className="bg-[#fff0f3] px-3 py-1 rounded-full flex items-center gap-1 cursor-pointer hover:bg-gray-100 transition">
      <span>Book Consultation</span>
    </div>
    <div className="bg-[#fff0f3] px-3 py-1 rounded-full flex items-center gap-1 cursor-pointer hover:bg-gray-100 transition">
      <span>Store</span>
    </div>
    <div className="border border-gray-200 px-3 py-1 rounded-lg flex items-center gap-1 cursor-pointer hover:bg-gray-100 transition">
      <FontAwesomeIcon icon={faSearch} className="text-gray-600" />
      <i className="fas fa-search text-gray-600"></i> <span>Search</span>
    </div>
    <div className="border border-gray-200 px-3 py-1 rounded-lg flex items-center gap-1 cursor-pointer hover:bg-gray-100 transition">
      <UserIcon className="w-5 h-5 text-black-600" />
      <i className="fas fa-user text-gray-600"></i> <span>Account</span>
    </div>
  </div>
  
</div>

  );
};

export default TopBar;
