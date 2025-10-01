import React from "react";
import { ChevronLeft, ChevronRight, Palette, Layers, Image as ImageIcon } from "lucide-react";
import StarsIcon from "../icons/StarsIcon";
import jImage from "../assets/Img/j.svg";
export default function HowItWorks() {
  return ( <>
    <div id="H" className="w-full md:px-32 mx-auto px-6 py-10">
  {/* Heading */}
  <div>
    <h2 className="text-2xl font-semibold text-gray-900">
      Your journey in 3 steps
    </h2>
    <p className="text-sm text-gray-500 mb-8">
      Swipe-ready layout with visuals. Dots below indicate progress.
    </p>
  </div>

  {/* Main Card */}
  <div className="relative flex items-center border w-full border-gray-200 rounded-xl px-4 py-5 md:px-10">
    {/* Left arrow */}
    <button className="hidden md:flex justify-center bg-[#fff0f3] rounded-xl py-3 px-5 shadow-sm">
      <ChevronLeft className="w-5 h-5 text-gray-600" />
    </button>

    {/* Card content */}
    <div className="flex flex-col md:flex-row bg-[#fffdfc] rounded-3xl border border-gray-200 p-6 mx-auto max-w-4xl w-full">
      {/* Image */}
      <div className="relative md:w-1/2 w-full pr-0 md:pr-6 mb-6 md:mb-0">
        <img
          src={jImage}
          alt="Concept"
          className="w-full h-64 md:h-full rounded-2xl object-cover"
        />

        {/* Badges */}
        <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
          <span className="px-3 py-1 text-xs rounded-full bg-[#a4969a] text-black shadow-md">
            2–3 concept boards
          </span>
          <span className="px-3 py-1 text-xs rounded-full bg-[#a4969a] text-black shadow-md">
            72h turnaround
          </span>
          <span className="px-3 py-1 text-xs rounded-full bg-[#a4969a] text-black shadow-md">
            Style + Colorways
          </span>
        </div>
      </div>

      {/* Text */}
      <div className="md:w-1/2 w-full flex flex-col">
        <span className="flex items-center text-sm font-medium bg-[#fff0f3] text-gray-700 mb-2 py-1 px-4 rounded-xl">
          <StarsIcon className="w-4 h-4 me-2" />
          Concept
        </span>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Vibrant concept development
        </h3>
        <p className="text-sm text-[#a68f98] mb-4">
          We translate your brief into mood boards, color palettes, and key material samples so
          you can instantly feel the direction.
        </p>

        <div className="flex flex-col gap-3">
          <button className="flex items-center gap-2 text-sm justify-start border border-gray-200 rounded-xl px-4 py-2">
            <Palette className="w-4 h-4 text-gray-600" />
            Palette & material swatches
          </button>
          <button className="flex items-center gap-2 text-sm justify-start border border-gray-200 rounded-xl px-4 py-2">
            <Layers className="w-4 h-4 text-gray-600" />
            2 design directions to choose
          </button>
          <button className="flex items-center gap-2 text-sm justify-start border border-gray-200 rounded-xl px-4 py-2">
            <ImageIcon className="w-4 h-4 text-gray-600" />
            Lifestyle references & styling cues
          </button>
        </div>

        {/* Footer buttons */}
        <div className="flex flex-col md:flex-row gap-3 mt-6">
          <button className="flex-1 bg-[#fff0f3] border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium">
            Sample concept pack
          </button>
          <button className="flex-1 bg-[#ff80a0] text-gray-900 rounded-xl px-4 py-3 text-sm font-medium">
            Approve & Proceed to Scheduling
          </button>
        </div>
      </div>
    </div>

    {/* Right arrow */}
    <button className="hidden md:flex justify-center py-3 px-5 bg-[#fff0f3] rounded-xl shadow-sm">
      <ChevronRight className="w-5 h-5 text-gray-600" />
    </button>
  </div>

  {/* Dots */}
  <div className="flex justify-center mt-8">
    <div className="w-3 h-3 bg-pink-400 rounded-full mx-1"></div>
    <div className="w-3 h-3 bg-gray-200 rounded-full mx-1"></div>
    <div className="w-3 h-3 bg-gray-200 rounded-full mx-1"></div>
  </div>

  {/* Footer links */}
  <div className="flex flex-col md:flex-row justify-center gap-4 mt-6">
    <button className="border border-gray-200 text-[#9a7f8a] rounded-xl px-6 py-3 text-sm bg-[#fffdfc]">
      Download process brochure
    </button>
    <button className="border border-gray-200 text-[#9a7f8a] rounded-xl px-6 py-3 text-sm bg-[#fffdfc]">
      See sample contract
    </button>
  </div>
</div>

     <div className="w-full bg-[#fff0f3] py-12 px-6 flex justify-center">
      <div className="w-full max-w-5xl">
        {/* Heading */}
        <h2 className="text-2xl font-semibold text-[#4a4a4a]">Get an instant estimate</h2>
        <p className="text-sm text-[#4a4a4a] mb-8">
          Use our quick calculator, then book a consult. Transparent pricing with pink highlights.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Calculator */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
            {/* Options */}
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <h4 className="text-sm font-medium text-gray-800 mb-2">Home Size</h4>
                <div className=" bg-[#fffdfc] flex flex-wrap gap-2">
                  {["1 BHK", "2 BHK", "3 BHK", "4 BHK"].map((item, idx) => (
                    <button
                      key={idx}
                      className="px-4 py-2 rounded-lg border border-gray-300 text-sm text-gray-700 hover:bg-pink-50"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-800 mb-2">Scope</h4>
                <div className="bg-[#fffdfc]  flex flex-wrap gap-2">
                  {["Full Home", "Renovation", "Modular Only"].map((item, idx) => (
                    <button
                      key={idx}
                      className="px-4 py-2 rounded-lg border border-gray-300 text-sm text-gray-700 hover:bg-pink-50"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-800 mb-2">Finish Level</h4>
                <div className="bg-[#fffdfc]  flex flex-wrap gap-2">
                  {["Premium", "Luxe", "Signature"].map((item, idx) => (
                    <button
                      key={idx}
                      className="px-4 py-2 rounded-lg border border-gray-300 text-sm text-gray-700 hover:bg-pink-50"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-800 mb-2">Kitchen Type</h4>
                <div className="bg-[#fffdfc] text-[#9a7f8a] flex flex-wrap gap-2">
                  {["Straight", "L-Shape", "U-Shape", "Island"].map((item, idx) => (
                    <button
                      key={idx}
                      className="px-4 py-2 rounded-lg border border-gray-300 text-sm text-gray-700 hover:bg-pink-50"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Estimate */}
            <div className="bg-[#fff0f3] rounded-xl p-4 flex items-center justify-between">
              <p className="text-sm text-gray-600">
                Indicative Estimate <br /> Taxes extra. Site visit recommended.
              </p>
              <div className="flex items-center gap-4">
                <span className="font-semibold text-gray-900">₹ 7.8–13.9 L</span>
                <button className="bg-[#ff80a0] text-gray-700 px-4 py-2 rounded-lg text-sm font-medium">
                  Get Detailed Quote
                </button>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
            <h4 className="text-sm font-medium text-gray-800 mb-4">Request a consultation</h4>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                placeholder="Full name"
                className=" bg-[#fffdfc] col-span-1 border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-pink-400 outline-none"
              />
              <input
                type="text"
                placeholder="Phone number"
                className=" bg-[#fffdfc] col-span-1 border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-pink-400 outline-none"
              />
              <input
                type="email"
                placeholder="Email"
                className="bg-[#fffdfc] col-span-1 border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-pink-400 outline-none"
              />
              <input
                type="text"
                placeholder="City"
                className="bg-[#fffdfc] col-span-1 border rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-pink-400 outline-none"
              />
            </div>
            <textarea
              placeholder="Project details (optional)"
              rows="3"
              className="bg-[#fffdfc] w-full border rounded-lg px-3 py-2 text-sm mb-3 focus:ring-1 focus:ring-pink-400 outline-none"
            ></textarea>

            <p className="text-xs text-gray-500 mb-4">
              By submitting, you agree to our{" "}
              <span className="underline cursor-pointer">Terms & Privacy</span>.
            </p>

            <button className="w-full bg-[#ff80a0] text-gray-700 px-4 py-2 rounded-lg text-sm font-medium">
              Submit
            </button>
          </div>
        </div>

        {/* Footer notes */}
        <div className="flex justify-center gap-12 mt-6 text-sm text-gray-600">
          <span>On-time delivery</span>
          <span>Warranty included</span>
          <span>Dedicated project manager</span>
        </div>
      </div>
    </div>
    
    </>
  );
}
