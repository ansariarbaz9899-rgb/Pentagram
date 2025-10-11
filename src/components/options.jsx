import React from "react";
import {
  Search,
  ShoppingCart,
  ShoppingBag,
  User,
  Menu,
  Heart,
} from "lucide-react";

// Single-file React + Tailwind component that renders the three header
// variations from your screenshot. Drop this file into a React app that
// has Tailwind and lucide-react installed.

export default function HeaderOptions() {
  const NavLink = ({ children, active }) => (
    <button
      className={`text-sm font-medium px-3 py-1 rounded-full leading-5 whitespace-nowrap focus:outline-none ${
        active
          ? "bg-pink-50 text-pink-600 border border-pink-100"
          : "text-gray-600 hover:bg-gray-50"
      }`}
    >
      {children}
    </button>
  );

  const SmallPill = ({ children, active }) => (
    <span
      className={`text-xs px-3 py-1 rounded-full border ${
        active ? "bg-pink-50 text-pink-600 border-pink-100" : "bg-white text-gray-600 border-gray-100"
      }`}
    >
      {children}
    </span>
  );

  return (
    <div className="min-h-screen bg-white p-8 font-sans text-gray-800 space-y-8">
      {/* Header Option 1 — Homepage */}
      <div>
        <h4 className="text-sm font-semibold mb-3">Header Option 1 — Homepage</h4>
        <header className="bg-white border border-gray-100 rounded-2xl p-3 shadow-sm flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
          {/* Left - Logo + Name */}
          <div className="flex items-center gap-3 md:min-w-[220px]">
            <div className="w-10 h-10 rounded-full bg-pink-500 text-white flex items-center justify-center font-semibold">
              PE
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-medium">Pentagram Expert</div>
            </div>
          </div>

          {/* Middle - nav (collapses on small) */}
          <nav className="flex-1 flex items-center gap-3 flex-wrap md:flex-nowrap">
            <a className="text-sm text-gray-600">How It Works</a>
            <button className="text-sm px-3 py-1 rounded-full bg-pink-50 text-pink-600 font-medium">Design Ideas</button>
            <a className="text-sm text-gray-600">Services</a>
            <a className="text-sm text-gray-600">Projects</a>
            <a className="text-sm text-gray-600">Consultation</a>
            <a className="text-sm text-gray-600">About</a>
            <a className="text-sm text-gray-600">Magazine</a>
            <a className="text-sm text-gray-600">Store</a>
          </nav>

          {/* Right - search + icons */}
          <div className="flex items-center gap-3 md:ml-auto">
            <div className="relative hidden sm:block">
              <input
                className="w-56 md:w-72 px-3 py-2 rounded-full border border-gray-100 bg-gray-50 text-sm placeholder-gray-400"
                placeholder="Search"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>

            <button className="p-2 rounded-md hover:bg-gray-50 hidden sm:inline-flex">
              <ShoppingCart className="w-5 h-5 text-gray-600" />
            </button>

            <button className="px-3 py-2 rounded-lg bg-pink-500 text-white text-sm font-medium flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              Store
            </button>
          </div>
        </header>
      </div>

      {/* Header Option 2 — About Us */}
      <div>
        <h4 className="text-sm font-semibold mb-3">Header Option 2 — About Us</h4>
        <header className="bg-white border border-gray-100 rounded-2xl p-3 shadow-sm flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-pink-500 text-white flex items-center justify-center font-semibold text-sm">PE</div>
            <div className="text-sm font-medium">Pentagram Expert</div>
          </div>

          <div className="flex-1 flex items-center gap-3 flex-wrap">
            <a className="text-sm text-gray-600">About</a>
            <a className="text-sm text-gray-600">Team</a>
            <SmallPill>Approach</SmallPill>
            <a className="text-sm text-gray-600">Careers</a>
            <a className="text-sm text-gray-600">Contact</a>
            <a className="text-sm text-gray-600">Press Kit</a>
          </div>

          <div className="flex items-center gap-3">
            <button className="px-4 py-2 rounded-lg text-sm border border-gray-200 hover:bg-gray-50">Book Consultation</button>
          </div>
        </header>
      </div>

      {/* Header Option 3 — Custom (with Store emphasis) */}
      <div>
        <h4 className="text-sm font-semibold mb-3">Header Option 3 — Custom (with Store emphasis)</h4>

        <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm space-y-4">
          {/* Top row */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3 min-w-[200px]">
              <div className="w-9 h-9 rounded-full bg-pink-500 text-white flex items-center justify-center font-semibold text-sm">PE</div>
              <div className="text-sm font-medium">Pentagram Expert</div>
            </div>

            <div className="flex-1">
              <div className="relative">
                <input
                  className="w-full md:w-2/3 px-4 py-2 rounded-full border border-gray-100 bg-gray-50 text-sm placeholder-gray-400"
                  placeholder="Search projects, palettes, stories"
                />
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button className="p-2 rounded-md hover:bg-gray-50"><ShoppingCart className="w-5 h-5 text-gray-600" /></button>
              <button className="px-3 py-2 rounded-lg bg-pink-500 text-white text-sm font-medium flex items-center gap-2">Store</button>
            </div>
          </div>

          {/* Pills row (pink rounded background like screenshot) */}
          <div className="bg-pink-50 rounded-full px-4 py-3 flex items-center gap-3 overflow-auto">
            <NavLink active>How It Works</NavLink>
            <SmallPill>Services</SmallPill>
            <SmallPill>Projects</SmallPill>
            <SmallPill>Modular Journey</SmallPill>
            <SmallPill>Magazine</SmallPill>
            <SmallPill>Blog</SmallPill>
            <SmallPill>Calculators</SmallPill>
            <SmallPill>Testimonials</SmallPill>
            <SmallPill>Refer a Friend</SmallPill>
            <SmallPill>Consultation</SmallPill>
            <SmallPill>About</SmallPill>
          </div>
        </div>
      </div>

      <p className="text-sm text-gray-500">Tip: This single-file component is styled with Tailwind classes. To perfectly match font/spacing/colors you can tweak Tailwind config (extend font sizes and colors) or replace the "PE" avatar with your brand asset.</p>
    </div>
  );
}
