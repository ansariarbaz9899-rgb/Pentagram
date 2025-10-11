// Price_Calculators.jsx
import React, { useState } from "react";

const CHOICES = {
  homeSize: ["1 BHK", "2 BHK", "3 BHK", "4 BHK"],
  kitchenType: ["Straight", "L-Shape", "U-Shape", "Island"],
  scope: ["Full Home", "Renovation", "Modular Only"],
  shutter: ["LAM", "Acrylic", "PU", "Veneer"],
  finish: ["Premium", "Luxe", "Signature"],
};

export default function Price_Calculators() {
  const [selected, setSelected] = useState({
    homeSize: null,
    kitchenType: null,
    scope: null,
    shutter: null,
    finish: null,
  });

  const toggle = (group, value) => {
    setSelected((s) => ({ ...s, [group]: s[group] === value ? null : value }));
  };

  const indicativePrice = "₹ 8.5–14.2 L";

  return (
    <div  
    id="price-calculator"
    className="w-full ">
      <div className="bg-[#f5c7d1]  p-6 sm:p-8 shadow-md">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h3 className="text-lg pl-17 pt-10 font-semibold text-gray-900">Price Calculators</h3>
            <p className="text-sm pl-17 text-gray-600 mt-1">
              Estimate in minutes for homes and kitchens
            </p>
          </div>
        </div>

        {/* Grid: left inputs / right estimate */}
        <div className="  pl-[65px] grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {/* Left: inputs */}
          <div className="md:col-span-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Home Size */}
              <div className="bg-white rounded-xl border  border-pink-100 p-3">
                <label className="text-xs text-gray-500">Home Size</label>
                <div className="mt-2 text-sm text-gray-400">
                  Select: <span className="text-gray-500">1 BHK • 2 BHK • 3 BHK • 4 BHK</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {CHOICES.homeSize.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => toggle("homeSize", opt)}
                      className={`text-sm px-3 py-1 rounded-full border ${
                        selected.homeSize === opt
                          ? "bg-[#c1405d] text-white border-transparent"
                          : "bg-white text-gray-600 border-pink-100"
                      } transition`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Kitchen Type */}
              <div className="bg-white rounded-xl border border-pink-100 p-3">
                <label className="text-xs text-gray-500">Kitchen Type</label>
                <div className="mt-2 text-sm text-gray-400">Straight • L-Shape • U-Shape • Island</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {CHOICES.kitchenType.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => toggle("kitchenType", opt)}
                      className={`text-sm px-3 py-1 rounded-full border ${
                        selected.kitchenType === opt
                          ? "bg-[#c1405d] text-white border-transparent"
                          : "bg-white text-gray-600 border-pink-100"
                      } transition`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scope */}
              <div className="bg-white rounded-xl border  border-pink-100 p-3">
                <label className="text-xs text-gray-500">Scope</label>
                <div className="mt-2 text-sm text-gray-400">
                  Full Home • Renovation • Modular Only
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {CHOICES.scope.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => toggle("scope", opt)}
                      className={`text-sm px-3 py-1 rounded-full border ${
                        selected.scope === opt
                          ? "bg-[#c1405d] text-white border-transparent"
                          : "bg-white text-gray-600 border-pink-100"
                      } transition`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Shutter Material */}
              <div className="bg-white rounded-xl border border-pink-100 p-3">
                <label className="text-xs text-gray-500">Shutter Material</label>
                <div className="mt-2 text-sm text-gray-400">LAM • Acrylic • PU • Veneer</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {CHOICES.shutter.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => toggle("shutter", opt)}
                      className={`text-sm px-3 py-1 rounded-full border ${
                        selected.shutter === opt
                          ? "bg-[#c1405d] text-white border-transparent"
                          : "bg-white text-gray-600 border-pink-100"
                      } transition`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Finish Level */}
              <div className="sm:col-span-2 bg-white rounded-xl border border-pink-100 p-3">
                <label className="text-xs text-gray-500">Finish Level</label>
                <div className="mt-2 text-sm text-gray-400">Premium • Luxe • Signature</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {CHOICES.finish.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => toggle("finish", opt)}
                      className={`text-sm px-3 py-1 rounded-full border ${
                        selected.finish === opt
                          ? "bg-[#c1405d] text-white border-transparent"
                          : "bg-white text-gray-600 border-pink-100"
                      } transition`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: estimate */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-xl p-4 border border-pink-100">
              <div className="mb-4">
                <p className="text-sm text-gray-600">Indicative Estimate</p>
                <p className="text-2xl font-semibold text-gray-900">{indicativePrice}</p>
                <p className="text-xs text-gray-500 mt-1">Taxes extra. Site visit recommended.</p>
              </div>

              <button className="w-full inline-flex justify-center items-center px-3 py-2 rounded-md bg-[#c1405d] text-[#222222] font-medium hover:bg-[#c97889] transition">
                Get Detailed Quote
              </button>
            </div>
          </div>
        </div>

        {/* Footer notes */}
        <div className=" font-semibold px-17 mt-6 flex flex-wrap gap-6 text-xs text-gray-600">
          <div>Transparent pricing</div>
          <div>On-time delivery</div>
          <div>5-year warranty</div>
        </div>
      </div>
    </div>
  );
}
