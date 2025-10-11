import React from "react";
import d1 from "../assets/Img/d1.svg";
import d2 from "../assets/Img/d2.svg";
import d3 from "../assets/Img/d3.svg";
import d4 from "../assets/Img/d4.svg";
import StarsIcon from "../icons/StarsIcon";
import CombIcon from "../assets/Img/m.png";
import OpenMood from "../assets/Img/bookm.png";
import heart1 from "../assets/Img/heart.png";
import living from "../assets/Img/living.png";
import bath from "../assets/Img/bath.png";
import kitchen from "../assets/Img/kitchen.png";
import bedroom from "../assets/Img/bedroom.png";
import room from "../assets/Img/room.png";
import afilter from "../assets/Img/afilter.png";
import garden from "../assets/Img/garden.svg";
import brass from "../assets/Img/brass.svg";
import office from "../assets/Img/office.svg";
import bed from "../assets/Img/bed.svg";
import soft from "../assets/Img/soft.svg";
import mkitchen from "../assets/Img/mkitchen.svg";
import plibrary from "../assets/Img/plibrary.svg";
import mboard from "../assets/Img/mboards.svg";
import lstory from "../assets/Img/stories.svg";
import { Palette, Bookmark, Wand2, Sparkles, Flame, Droplet, Leaf, Heart as HeartIcon } from "lucide-react";
import { CiShare2 } from "react-icons/ci";

const cardData = [
  {
    title: "Soft Luxe Living",
    image: soft,
    overlays: [
      { icon: HeartIcon, text: "1.2k" },
      { icon: Palette, text: "Neutral Blush" },
    ],
    btns: [
      { text: "View details", bg: "#f5c7d1", textColor: "text-gray-700" },
      { text: "Book Consultation", bg: "#ff80a0", textColor: "text-gray-900" },
    ],
  },
  {
    title: "Serene Bedroom",
    image: bed,
    overlays: [
      { icon: Sparkles, text: "Minimal" },
      { icon: Bookmark, text: "920 saves" },
    ],
    btns: [
      { text: "See palette", bg: "#f5c7d1", textColor: "text-gray-700" },
      { text: "Approve & Proceed to Scheduling", bg: "#ff80a0", textColor: "text-gray-900" },
    ],
  },
  {
    title: "Monochrome Kitchen",
    image: mkitchen,
    overlays: [
      { icon: Flame, text: "Trending" },
    ],
    btns: [
      { text: "Modular ideas", bg: "#f5c7d1", textColor: "text-gray-700" },
      { text: "Book Consultation", bg: "#ff80a0", textColor: "text-gray-900" },
    ],
  },
  {
    title: "Terrazzo & Brass",
    image: brass,
    overlays: [
      { icon: Droplet, text: "Bath" },
    ],
    btns: [
      { text: "Spec details", bg: "#f5c7d1", textColor: "text-gray-700" },
      { text: "Book Consultation", bg: "#ff80a0", textColor: "text-gray-900" },
    ],
  },
  {
    title: "Warm Home Office",
    image: office,
    overlays: [
      { icon: null, text: "Workspace", img: office },
    ],
    btns: [
      { text: "View details", bg: "#f5c7d1", textColor: "text-gray-700" },
      { text: "Book Consultation", bg: "#ff80a0", textColor: "text-gray-900" },
    ],
  },
  {
    title: "Kids Playroom",
    image: garden,
    overlays: [
      { icon: Leaf, text: "Outdoor" },
    ],
    btns: [
      { text: "View set", bg: "#f5c7d1", textColor: "text-gray-700" },
      { text: "Book Consultation", bg: "#ff80a0", textColor: "text-gray-900" },
    ],
  },
];

export default function InteriorSection() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-11">
      {/* ------------------- MAIN SECTION ------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Section */}
        <div className="bg-[#fffdfc] px-4 rounded-xl border border-gray-200 flex flex-col justify-center">
          <span className="flex text-sm font-medium text-gray-600 mb-3 px-3 py-2 rounded-full bg-[#f5c7d1] w-max">
            <StarsIcon className="w-4 h-4 me-2" /> Design Ideas Studio
          </span>

          <h2 className="text-4xl text-gray-900 leading-snug mb-4">
            <span className="font-bold">Editorial-worthy interiors,</span> <br />
            <span className="font-normal text-gray-700">
              distilled into shoppable <br /> stories.
            </span>
          </h2>

          <p className="text-[#9a7f8a] text-base mb-6">
            <span className="font-medium">
              Browse living, bedroom, kitchen and more. Save what you love, build a{" "}
            </span>
            <br />
            palette in soft pink and warm neutrals, and turn it into a plan with our designers.
          </p>

          {/* Buttons */}
          <div className="flex gap-3 mb-6">
            <button className="flex items-center px-5 py-2 rounded-xl bg-[#ff80a0] text-gray-800 font-medium shadow-sm hover:bg-pink-600">
              <Wand2 className="w-5 h-5 mr-2" /> Generate my style
            </button>
            <button className="flex items-center gap-2 px-5 py-2 rounded-xl border-gray-300 bg-[#f5c7d1] text-gray-700 font-medium hover:bg-gray-100">
              <Palette size={17} className="text-gray-600" /> Build palette
            </button>
            <button className="flex items-center px-5 py-2 rounded-xl border-gray-300 bg-[#f5c7d1] text-gray-700 font-medium hover:bg-gray-100">
              <img src={OpenMood} alt="" className="w-5 h-5 mr-2" /> Open moodboard
            </button>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-2 border border-gray-100 py-1 px-3 rounded-xl">
              <img src={heart1} alt="" /> 2.4k saves today
            </span>
            <span className="flex items-center gap-2 border border-gray-100 py-1 px-3 rounded-xl">
              <Palette size={16} className="text-gray-400" /> 120+ palettes
            </span>
            <span className="flex items-center gap-2 border border-gray-100 py-1 px-3 rounded-xl">
              <img src={CombIcon} alt="" /> Modular-ready
            </span>
          </div>
        </div>

        {/* Right Section: Images */}
        <div className="grid grid-cols-2 gap-4">
          {[{img: d1, icon: living, text: "Living"}, {img: d2, icon: bedroom, text: "Bedroom"}, {img: d3, icon: kitchen, text: "Kitchen"}, {img: d4, icon: bath, text: "Bath"}].map((item, idx) => (
            <div key={idx} className="relative rounded-xl overflow-hidden">
              <img src={item.img} alt={item.text} className="w-full h-full object-cover" />
              <span className="flex absolute bottom-3 left-3 bg-white text-gray-900 font-medium px-3 py-1 rounded-full text-sm shadow items-center">
                <img src={item.icon} alt="" className="pr-2 w-5 h-4" /> {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ------------------- CHIPS ROW ------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 text-sm">
        {/* AI Style Match */}
        <div className="flex flex-col justify-center px-6 py-5 bg-[#fffdfc] border border-gray-200 rounded-3xl h-full">
          <div className="flex items-start gap-3">
            <Wand2 className="w-5 h-5 text-gray-700 mt-1" />
            <div className="flex flex-col">
              <span className="font-semibold text-gray-900">AI Style Match</span>
              <span className="text-gray-500">Upload a room, get 6 instant variations</span>
            </div>
          </div>
        </div>

        {/* Room Presets */}
        <div className="flex flex-col justify-center px-6 py-5 bg-[#fffdfc] border border-gray-200 rounded-3xl h-full">
          <div className="flex items-start gap-3">
            <img src={room} alt="" className="w-6 h-6 pt-1" />
            <div className="flex flex-col">
              <span className="font-semibold text-gray-900">Room Presets</span>
              <span className="text-gray-500">Living • Bedroom • Kitchen • Bath</span>
            </div>
          </div>
        </div>

        {/* Palette Builder */}
        <div className="flex flex-col justify-center px-6 py-5 bg-[#fffdfc] border border-gray-200 rounded-3xl h-full">
          <div className="flex items-start gap-3">
            <Palette size={20} className="text-gray-700" />
            <div className="flex flex-col">
              <span className="font-semibold text-gray-900">Palette Builder</span>
              <span className="text-gray-500">Soft pink, warm neutrals, and more</span>
            </div>
          </div>
        </div>
      </div>

      {/* ------------------- FILTER BUTTONS ------------------- */}
      <div className="flex items-center gap-2 mb-6 border border-gray-200 rounded-2xl px-3 py-5 mt-8">
        {["All","Living Rooms","Bedrooms","Kitchens","Bathrooms","Kids","Workspaces","Outdoor"].map((cat, idx) => (
          <button
            key={idx}
            className={`font-medium px-4 py-1.5 text-sm rounded-full transition-colors ${
              idx === 0 ? "bg-[#ff80a0] text-gray-700" : "border border-gray-200 text-gray-700 hover:bg-[#f5c7d1]"
            }`}
          >
            {cat}
          </button>
        ))}
        <button className="bg-[#f5c7d1] ml-auto flex items-center gap-2 px-4 py-1.5 text-sm rounded-full border border-gray-200 text-gray-700 transition-colors">
          <img src={afilter} alt="" /> Advanced Filters
        </button>
      </div>

      {/* ------------------- CARD GRID ------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cardData.map((card, index) => (
          <div key={index} className="rounded-xl border border-gray-200 overflow-hidden bg-white shadow-sm hover:shadow-md transition">
            <div className="relative">
              <img src={card.image} alt={card.title} className="w-full h-44 object-cover" />

              {/* Overlays */}
              <div className="absolute top-2 left-2 flex gap-2 flex-wrap">
                {card.overlays.map((o, i) => (
                  <span key={i} className="bg-[#f5c7d1] text-gray-700 text-xs px-3 py-1 rounded-full shadow flex items-center gap-1 font-medium">
                    {o.icon ? <o.icon size={14} /> : <img src={o.img} alt="" className="w-4 h-4" />}
                    {o.text}
                  </span>
                ))}
              </div>
            </div>

            {/* Card Content */}
            <div className="p-4">
              <h3 className="font-medium text-gray-900">{card.title}</h3>
              <div className="text-xs text-gray-500 mb-4">
                <span>5 min read</span> • <span>Save</span>
              </div>
              <div className="flex gap-3 mt-4">
                {card.btns.map((btn, i) => (
                  <button key={i} className={`text-sm px-4 py-2 rounded-lg font-medium hover:opacity-90 transition`} style={{ backgroundColor: btn.bg }}>
                    <span className={i === 0 ? "text-[#555455]" : btn.textColor}>{btn.text}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ------------------- BOTTOM UTILITIES ------------------- */}
      <div className="w-screen bg-[#f5c7d1] py-12 relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] mt-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[{img: plibrary, title: "Palette Library", desc: "Hundreds of designer-approved colorways."},
              {img: mboard, title: "Material Boards", desc: "Mix marble, wood, brass for timeless style."},
              {img: lstory, title: "Lighting Stories", desc: "Set the mood with layered lighting."}].map((item, idx) => (
                <div key={idx} className="flex items-center bg-white rounded-2xl overflow-hidden shadow-sm">
                  <img src={item.img} alt={item.title} className="w-24 h-full object-cover"/>
                  <div className="p-4">
                    <h4 className="font-medium text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </div>
            ))}
          </div>
        </div>
      </div>

      {/* ------------------- PROPOSAL CTA ------------------- */}
      <div className="max-w-6xl mx-auto px-6 mt-16 bg-white rounded-2xl border border-gray-200 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <p className="text-sm text-gray-700">
          <span className="font-medium">Ready to get a tailored proposal?</span><br />
          Share your saved ideas and get a personalized design roadmap.
        </p>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm flex items-center gap-2 hover:bg-gray-100">
            <CiShare2 className="w-4 h-4"/>
            Share floor plan
          </button>
          <button className="px-4 py-2 rounded-lg text-gray-900 bg-[#ff80a0] text-sm font-medium">
            Book consultation
          </button>
        </div>
      </div>
    </div>
  );
}
