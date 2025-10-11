import React from "react";
import phouse from "../assets/Img/phouse.svg";
import sbedroom from "../assets/Img/sbedroom.svg";
import skitchen from "../assets/Img/skitchen.svg";
import sbath from "../assets/Img/sbath.svg";
import aliving from "../assets/Img/aliving.svg";
import spkitchen from "../assets/Img/spkitchen.svg";
import obath from "../assets/Img/obath.svg";
import gdining from "../assets/Img/gdining.svg";
import msuite from "../assets/Img/msuite.svg";
import estudy from "../assets/Img/estudy.svg";
import scandSalon from "../assets/Img/scandSalon.svg";
import calmBedroom from "../assets/Img/calmBedroom.svg";
import terrazzoBath from "../assets/Img/terrazzoBath.svg";
import kidsRoom from "../assets/Img/kidsRoom.svg";
import oakKitchen from "../assets/Img/oakKitchen.svg";
import workNook from "../assets/Img/workNook.svg";
import curated1 from "../assets/Img/curated1.svg";
import curated2 from "../assets/Img/curated2.svg";
import curated3 from "../assets/Img/curated3.svg";
import curated4 from "../assets/Img/curated4.svg";
import curated5 from "../assets/Img/curated5.svg";
import curated6 from "../assets/Img/curated6.svg";
import curated7 from "../assets/Img/curated7.svg";
import curated8 from "../assets/Img/curated8.svg";
import slounge from "../assets/Img/slounge.svg";
import { LuUpload } from "react-icons/lu";


const Projects = () => {
  const featured = [
    {
      title: "Penthouse • Luxury",
      img: phouse, 
      size: "col-span-2 row-span-2",
      subtitle: "Mumbai • 2,400 sqft",
    },
    {
      title: "Scandi Bedroom",
      img: sbedroom,
    },
    {
      title: "Signature Kitchen",
      img: skitchen,
    },
    {
      title: "Spa Bath",
      img: sbath,
    },
    {
      title: "Art Living",
      img: aliving,
    },
  ];

  const luxury = [
    {
      title: "Penthouse Lounge",
      subtitle: "Mumbai • 2,400 sqft",
      img: slounge,
    },
     {
      title: "Showpiece Kitchen",
      subtitle: "Arabescato marble",
      img: spkitchen,
    },
     {
      title: "Onyx Bath",
      subtitle: "Backlit stone",
      img: obath,
    },
    {
      title: "Grand Dining",
      subtitle: "New Delhi • Bespoke brass",
      img: gdining,
    },
    {
      title: "Master Suite",
      subtitle: "Elegant interiors",
      img: msuite,
    },
   
   
    {
      title: "Executive Study",
      subtitle: "Smoked oak + brass",
      img: estudy,
    },
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-semibold text-gray-900">Projects</h1>
        <p className="text-[#a77d8f] font-medium mt-2">
          Explore our works by style and space. A showcase-style gallery with
          interactive layouts.
        </p>

        {/* Filter buttons */}
        <div className="flex gap-3 mt-6 flex-wrap">
          {["All", "Luxury", "Contemporary", "Apartments", "Villas"].map(
            (f, i) => (
              <button
                key={i}
                className={`px-5 py-2 rounded-full text-sm ${
                  i === 0
                    ? "bg-[#fffdfc] text-gray-700 border border-gray-300 hover:bg-gray-100"
                    : "border border-gray-300 text-gray-700 hover:bg-gray-100"
                }`}
              >
                {f}
              </button>
            )
          )}
        </div>
      </div>

      {/* Featured this month */}
      <div className="max-w-6xl mx-auto px-6 mb-16">
        <h2 className="text-xl font-semibold text-gray-900 ">
          Featured this month
        </h2>
        <p className="mb-4 text-[#a77d8f] font-medium">Large hero visuals to set the tone</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {featured.map((f, i) => (
            <div
              key={i}
              className={`relative rounded-xl overflow-hidden ${f.size || ""}`}
            >
              <img
                src={f.img}
                alt={f.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 left-2 bg-[#ffe9f0] text-xs font-medium px-3 py-1 rounded-full shadow">
                {f.title}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Luxury Homes */}
      <div className="w-full bg-[#f5c7d1] py-12">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-xl font-semibold text-gray-900 ">
            Luxury Homes
          </h2>
          <p className="text-[#a78d97] font-medium mb-6">
            Marble, brass and tailored detailing.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {luxury.map((l, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden bg-white shadow-sm"
              >
                <img
                  src={l.img}
                  alt={l.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h4 className="font-medium text-gray-900">{l.title}</h4>
                  <p className="text-sm text-[#a08791]">{l.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>



<div className="w-full bg-white">
  <div className="max-w-6xl mx-auto px-6 py-12">
    <h2 className="text-2xl font-semibold">Contemporary Living</h2>
    <p className="text-[#a78f99] font-medium mt-1">
      Light woods, minimal lines and calm palettes.
    </p>

    {/* Masonry layout */}
    <div className="columns-1 md:columns-3 lg:columns-3 gap-6 mt-8">
      {/* Column 1 */}
      <div className="mb-6 break-inside-avoid rounded-2xl overflow-hidden shadow-sm bg-white">
        <img src={scandSalon} alt="Scandi Salon" className="w-full object-cover transform transition duration-500 hover:scale-105" />
        <div className="p-3">
          <h3 className="font-medium text-gray-900">Scandi Salon</h3>
          <p className="text-sm text-[#9b7686] font-medium">Bangalore • 1,600 sqft</p>
        </div>
      </div>

      <div className="mb-6 break-inside-avoid rounded-2xl overflow-hidden shadow-sm bg-white">
        <img src={oakKitchen} alt="Oak Kitchen" className="w-full object-cover  transform transition duration-500 hover:scale-105" />
        <div className="p-3">
          <h3 className="font-medium text-gray-900">Oak Kitchen</h3>
          <p className="text-sm text-[#9b7686] font-medium">Matte white + oak</p>
        </div>
      </div>

      {/* Column 2 */}
      <div className="mb-6 break-inside-avoid rounded-2xl overflow-hidden shadow-sm bg-white">
        <img src={calmBedroom} alt="Calm Bedroom" className="w-full object-cover  transform transition duration-500 hover:scale-105" />
        <div className="p-3">
          <h3 className="font-medium text-gray-900">Calm Bedroom</h3>
          <p className="text-sm text-[#9b7686] font-medium">Soft pink textiles</p>
        </div>
      </div>

      <div className="mb-6 break-inside-avoid rounded-2xl overflow-hidden shadow-sm bg-white">
        <img src={workNook} alt="Work Nook" className="w-full object-cover  transform transition duration-500 hover:scale-105" />
        <div className="p-3">
          <h3 className="font-medium text-gray-900">Work Nook</h3>
          <p className="text-sm text-[#9b7686] font-medium">Integrated storage</p>
        </div>
      </div>

      {/* Column 3 */}
      <div className="mb-6 break-inside-avoid rounded-2xl overflow-hidden shadow-sm bg-white">
        <img src={terrazzoBath} alt="Terrazzo Bath" className="w-full object-cover  transform transition duration-500 hover:scale-105" />
        <div className="p-3">
          <h3 className="font-medium text-gray-900">Terrazzo Bath</h3>
          <p className="text-sm text-[#9b7686] font-medium">Walk-in shower</p>
        </div>
      </div>

      <div className="mb-6 break-inside-avoid rounded-2xl overflow-hidden shadow-sm bg-white">
        <img src={kidsRoom} alt="Kids Room" className="w-full object-cover  transform transition duration-500 hover:scale-105" />
        <div className="p-3">
          <h3 className="font-medium text-gray-900">Kids Room</h3>
          <p className="text-sm text-[#9b7686] font-medium">Playful geometry</p>
        </div>
      </div>
    </div>
  </div>
</div>









      {/* Curated Sets */}
<div className="bg-[#f5c7d1] py-12">
  <div className="max-w-6xl mx-auto px-6">
    <h2 className="text-2xl font-semibold">Curated Sets</h2>
    <p className="text-gray-500 mt-1">
      Room-by-room stories with complementary vignettes.
    </p>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
      {[curated1, curated2, curated3, curated4, curated5, curated6, curated7, curated8].map(
        (img, i) => (
          <div
            key={i}
            className="rounded-xl overflow-hidden shadow-sm bg-white"
          >
            <img
              src={img}
              alt={`curated-${i}`}
              className="w-full h-40 object-cover"
            />
          </div>
        )
      )}
    </div>
  </div>
</div>

{/* Bottom CTA Section (white background) */}
<div className="w-full bg-white">
  <div className="max-w-6xl mx-auto px-6 py-12 border-t border-gray-200">
    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-gray-700 font-semibold">
        Seen something you love?
        <span className="block text-[#9a7f8a] font-semibold text-sm">
          Share your floor plan and we’ll adapt the look to your home.
        </span>
      </p>
      <div className="flex gap-3">
        <button className="inline-flex gap-2 px-4 py-2 rounded-lg border border-gray-200  bg-[#f5c7d1] text-gray-700 font-medium">
         <LuUpload className="mt-1"/> Share floor plan
        </button>
        <button className="px-4 py-2 rounded-lg bg-[#ff80a0] text-gray-700 font-medium">
          Book consultation
        </button>
      </div>
    </div>
  </div>
</div>

    </div>
    
  );
};

export default Projects;
