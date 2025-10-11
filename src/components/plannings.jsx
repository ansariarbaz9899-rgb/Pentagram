import React, { useState } from "react";
import { MdOutlineContentCopy } from "react-icons/md";
import { AiOutlineUpload } from "react-icons/ai";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import k1 from "../assets/Img/k1.svg"
import k2 from "../assets/Img/k2.svg"
import hero from "../assets/Img/hero.jpg"




export default function OfferingsPricing() {
  const [sqft, setSqft] = useState(1200);
  const [bedrooms, setBedrooms] = useState(3);
  const [scope, setScope] = useState("Premium");
  const [includeModular, setIncludeModular] = useState(true);
  const [includeWork, setIncludeWork] = useState(false);

  // Basic cost estimation
  const baseRate = scope === "Premium" ? 1450 : 1100;
  const estimatedCost = sqft * baseRate * (includeModular ? 1.1 : 1) * (includeWork ? 1.05 : 1);
  const minCost = (estimatedCost * 0.9) / 100000;
  const maxCost = (estimatedCost * 1.1) / 100000;
  const location = useLocation();

   useEffect(() => {
    if (location.state?.scrollToRefer) {
      const section = document.getElementById("refer-friend");
      if (section) {
        const yOffset = -100; // adjust this value to move above the section
        const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  }, [location]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 font-[Inter] text-gray-800">
      {/* Header */}
      <div className="flex justify-between items-start mb-10">
        <div>
          <p className="text-sm text-gray-500 mb-1">Plans, calculation & estimates</p>
          <h2 className="text-2xl font-semibold">
            Offerings, Pricing & Modular Journey
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            A single, well-structured page to explore our services, estimate costs, and invite friends—crafted for clarity and speed.
          </p>
        </div>
        <button className="bg-[#ff80a0] hover:bg-pink-200 text-gray-700 text-sm px-4 py-2 rounded-xl font-medium">
          Start your project
        </button>
      </div>

     {/* Offerings Section */}
<div className="mb-12">
  <h3 className="text-lg font-semibold mb-4">Offerings</h3>
  <p className="text-gray-500 text-sm mb-5">
    Pick a track that fits your scope and timeline.
  </p>

  <div className="grid md:grid-cols-3 gap-6">
    {[
      {
        title: "End-to-End Residential",
        desc: " Concept to handover with architecture coordination, bespoke millwork and site ops.",
        note: "Starts ₹3,499/sqft",
        image: hero,
        btnText: "View details",
      },
      {
        title: "Kitchen & Wardrobes",
        desc: "High-performance modular systems with curated finishes and hardware.",
        note: "Bundle savings",
        image: k1,
        btnText: "View finishes",
      },
      {
        title: "Furnish & Style",
        desc: "Space planning, furniture, lighting, and soft finishes for a move-in ready home.",
        note: "Custom proposal",
        image: k2,
        btnText: "See packages",
      },
    ].map((item, idx) => (
     <div
  key={idx}
  className="rounded-2xl border border-gray-200 overflow-hidden bg-white shadow-sm hover:shadow-md transition"
>
  <div className="h-44 bg-gray-100">
    <img
      src={item.image}
      alt={item.title}
      className="w-full h-full object-cover"
    />
  </div>

  <div className="p-5">
    <h4 className="font-semibold mb-1">{item.title}</h4>
    <p className="text-sm text-gray-500 mb-6">{item.desc}</p>

    <div className="flex justify-between items-end mt-6">
      <p className="text-xs text-gray-400">{item.note}</p>
      <button className="text-gray-700 border border-gray-200 py-2 px-4 rounded-l text-sm  hover:underline translate-y-1">
        {item.btnText}
      </button>
    </div>
  </div>
</div>


    ))}
  </div>
</div>

      {/* Price Calculator */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Price Calculator</h3>
        <p className="text-gray-500 text-sm mb-5">
          Adjust sliders and toggles to estimate a ballpark budget.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1">
                Home size (sqft)
              </label>
              <input
                type="range"
                min="500"
                max="4000"
                step="100"
                value={sqft}
                onChange={(e) => setSqft(Number(e.target.value))}
                className="w-full accent-[#c1405d]"
              />
              <div className="text-sm text-gray-600">{sqft} sqft</div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Bedrooms</label>
              <input
                type="number"
                min="1"
                max="6"
                value={bedrooms}
                onChange={(e) => setBedrooms(Number(e.target.value))}
                className="border rounded-lg w-24 px-2 py-1 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Scope level</label>
              <select
                value={scope}
                onChange={(e) => setScope(e.target.value)}
                className="border rounded-lg px-3 py-2 text-sm"
              >
                <option>Standard</option>
                <option>Premium</option>
              </select>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={includeModular}
                onChange={(e) => setIncludeModular(e.target.checked)}
                className="accent-[#c1405d]"
              />
              <span className="text-sm">Include modular (kitchen + wardrobes)</span>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={includeWork}
                onChange={(e) => setIncludeWork(e.target.checked)}
                className="accent-[#c1405d]"
              />
              <span className="text-sm">
                Site work (false ceiling, paint, electricals)
              </span>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-5 border-t md:border-t-0 md:border-l border-gray-100 pt-5 md:pt-0 md:pl-8">
            <h4 className="text-xl font-semibold text-gray-800">
              ₹{minCost.toFixed(1)}–{maxCost.toFixed(1)} L
            </h4>
            <p className="text-gray-500 text-sm">
              Based on {sqft} sqft, {bedrooms}BHK, {scope} finishes, delivery 10–14 weeks.
            </p>

            <button className="bg-[#c1405d] hover:bg-[#c0687b] text-white px-4 py-2 rounded-lg text-sm font-medium">
              Get detailed quote
            </button>
            <button className="text-sm text-[#c1405d] font-medium hover:underline block">
              Share floor plan
            </button>

            {/* Breakdown */}
            <div className="pt-4 border-t border-gray-100 text-sm text-gray-700 space-y-1">
              <div className="flex justify-between"><span>Design fee</span><span>₹1.2 L</span></div>
              <div className="flex justify-between"><span>Modular systems</span><span>₹7.8 L</span></div>
              <div className="flex justify-between"><span>Loose furniture</span><span>₹3.4 L</span></div>
              <div className="flex justify-between"><span>Lighting & decor</span><span>₹1.6 L</span></div>
              <div className="flex justify-between"><span>Contingency</span><span>₹1.1 L</span></div>
            </div>

            <button className="text-sm text-gray-500 hover:text-gray-700 border border-gray-200 px-3 py-1.5 rounded-lg mt-4">
              Download estimate
            </button>
          </div>
        </div>
      </div>
     <section id="refer-friend" className="w-full bg-[#f5c7d1] py-12 px-4 md:px-10 lg:px-20 rounded-2xl mt-10">
      <div className="flex flex-col gap-8">
        {/* Header */}
        <div>
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800">
            Refer a Friend
          </h2>
          <p className="text-gray-500 text-sm md:text-base mt-1">
            Gift calm, crafted interiors. Earn rewards for every successful referral.
          </p>
        </div>

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left: Referral Code */}
          <div className="bg-white rounded-xl border border-gray-100 p-5 flex flex-col justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-2">Your referral code</p>
              <div className="flex items-center justify-between bg-[#f5c7d1] px-4 py-3 rounded-lg border border-pink-100">
                <span className="font-medium text-gray-800">PE-RISHABH-9234</span>
                <button className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-800 transition">
                  <MdOutlineContentCopy size={16} />
                  Copy
                </button>
              </div>
              <div className="flex justify-between text-sm text-gray-500 mt-2">
                <span>You get ₹10,000</span>
                <span>They get 5% off</span>
              </div>
            </div>

            <button className="self-end mt-4 md:mt-0 bg-[#c1405d] hover:bg-[#b16475] text-white px-4 py-2 rounded-full text-sm transition">
              Generate referral link
            </button>
          </div>

          {/* Right: How rewards work */}
          <div className="bg-white rounded-xl border border-gray-100 p-5 flex flex-col justify-between">
            <div>
              <h3 className="text-gray-800 font-medium mb-2">How rewards work</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Share your link. When your friend books a project above ₹5L, both of you
                receive your rewards after kickoff.
              </p>
            </div>
            <div className="flex justify-between items-center mt-4">
              <button className="border border-gray-200 rounded-full px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 transition">
                Terms
              </button>
              <button className="bg-[#c1405d] hover:bg-[#c1405d] text-white px-4 py-2 rounded-full text-sm transition">
                Share now
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="bg-white border border-gray-100 rounded-xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h4 className="text-gray-800 font-medium">
              Ready to get a tailored proposal?
            </h4>
            <p className="text-sm text-gray-600">
              Upload your floor plan—receive an itemized estimate in 48 hours.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-1 border border-gray-200 rounded-full px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 transition">
              <AiOutlineUpload size={16} />
              Share floor plan
            </button>
            <button className="bg-[#c1405d] hover:bg-[#c1405d] text-white px-4 py-2 rounded-full text-sm transition">
              Book consultation
            </button>
          </div>
        </div>
      </div>
    </section>
    </div>
  
  );
}
