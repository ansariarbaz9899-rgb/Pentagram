import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { UserIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react"; // ✅ for mobile toggle

const TopBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white px-6 md:px-14 py-2 mt-3 z-50  sticky top-0">
      <div className="flex justify-between items-center">
        {/* Left: Logo + Name */}
        <div className="flex items-center">
          <span className="bg-[#c1405d] text-[#222222] px-2 py-1 rounded-xl font-bold mr-2">
            PE
          </span>
          <Link
            to="/"
            className="text-gray-800 font-semibold hover:text-blue-500 transition"
          >
            Pentagram Expert
          </Link>
        </div>

        {/* Desktop Right Options */}
        <div className="hidden md:flex items-center gap-2">
          <div className="bg-[#f5c7d1] px-3 py-1 rounded-full flex items-center gap-1 cursor-pointer hover:bg-gray-100 transition">
            <span>Book Consultation</span>
          </div>
          <div className="bg-[#f5c7d1] px-3 py-1 rounded-full flex items-center gap-1 cursor-pointer hover:bg-gray-100 transition">
            <span>Store</span>
          </div>
          <div className="border border-gray-200 px-3 py-1 rounded-lg flex items-center gap-1 cursor-pointer hover:bg-gray-100 transition">
            <FontAwesomeIcon icon={faSearch} className="text-gray-600" />
            <span>Search</span>
          </div>
          <div className="border border-gray-200 px-3 py-1 rounded-lg flex items-center gap-1 cursor-pointer hover:bg-gray-100 transition">
            <UserIcon className="w-5 h-5 text-black-600" />
            <span>Account</span>
          </div>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden mt-3 space-y-2 border-t pt-3">
          <div className="bg-[#f5c7d1] px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100 transition">
            Book Consultation
          </div>
          <div className="bg-[#f5c7d1] px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100 transition">
            Store
          </div>
          <div className="border border-gray-200 px-3 py-2 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-gray-100 transition">
            <FontAwesomeIcon icon={faSearch} className="text-gray-600" />
            <span>Search</span>
          </div>
          <div className="border border-gray-200 px-3 py-2 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-gray-100 transition">
            <UserIcon className="w-5 h-5 text-black-600" />
            <span>Account</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TopBar;
