import React from "react";
import founderImg from "../assets/Img/hero.jpg"; // replace with your image path
import { Sparkles, Palette, Star, } from "lucide-react";
import { LuUpload } from "react-icons/lu";
import t1 from "../assets/Img/t1.svg"
import t2 from "../assets/Img/t2.svg"
import t3 from "../assets/Img/t3.svg"
import t4 from "../assets/Img/t4.svg"
import t5 from "../assets/Img/t5.svg"
import t6 from "../assets/Img/t6.svg"
import t7 from "../assets/Img/t7.svg"
import t8 from "../assets/Img/t8.svg"
import client1 from "../assets/Img/client 1.svg"
import client2 from "../assets/Img/client 2.svg"
import client3 from "../assets/Img/client 3.svg"
import { PiMedalLight } from "react-icons/pi";
import { LuLeaf } from "react-icons/lu";
import { Ruler } from "lucide-react";
import { LuQuote } from "react-icons/lu";
import { GrDocumentText } from "react-icons/gr"
import virtualm from "../assets/Img/SVG.svg"
import mod from "../assets/Img/SVG1.svg"
import site from "../assets/Img/SVG2.svg"




export default function InteriorLandingPage() {
    const testimonials = [
    {
      stars: 5,
      text: "The process was unbelievably smooth. Our home feels calm and luxurious—exactly as promised.",
      name: "Neha & Varun",
      role: "Gurugram • 4BHK",
      img: client1, // replace with actual image
    },
    {
      stars: 5,
      text: "Transparent pricing and impeccable execution. The team was proactive and detail-driven.",
      name: "Rohit Gupta",
      role: "Mumbai • Penthouse",
      img: client2,
    },
    {
      stars: 5,
      text: "They turned our Pinterest board into reality—and improved it. We love the bespoke millwork.",
      name: "Aisha Merchant",
      role: "Bangalore • Villa",
      img: client3,
    },
  ];

  return (
    <>
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-16">
      {/* Hero Section */}
      <section className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <div className="space-y-5">
          
<span className="inline-flex items-center gap-1 bg-[#f5c7d1] rounded-xl px-2 py-1 text-sm text-[#615f5f] font-medium">
  <Sparkles className="h-4 w-4" />
  Award-winning residential studio
</span>

          <h1 className="text-4xl font-bold leading-snug">
            Calm, crafted interiors for <br />{" "}
  <span className="font-medium">modern luxury living</span>
</h1>

          <p className="text-[#ad97a0]">
           <b> We design homes that breathe—light airy, open,</b> and bespoke. With
            timeless detailing, luxurious finishes, and thoughtful layouts.
          </p>
          <div className="flex gap-3">
            <button className="bg-[#ff80a0] text-gray-700 font-semibold px-6 py-3 rounded-lg hover:bg-pink-600">
              Start your project
            </button>
            <button className="border border-gray-200 px-6 py-3 rounded-lg hover:bg-gray-100">
              Explore portfolio
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 text-center pt-6">
            <div className="border border-gray-200  rounded-lg py-3">
              <p className="font-bold">250+</p>
              <p className="text-sm text-gray-500">Homes Delivered</p>
            </div>
            <div className="border border-gray-200 rounded-lg py-3">
              <p className="font-bold">9.6/10</p>
              <p className="text-sm text-gray-500">Client Satisfaction</p>
            </div>
            <div className="border border-gray-200  rounded-lg py-3">
              <p className="font-bold">11</p>
              <p className="text-sm text-gray-500">Service Years</p>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        {/* Big photo */}
{/* Wrapper */}
<div className="flex flex-col">
  {/* Big photo */}
  <div className=" rounded-xl  shadow-md bg-white hover:scale-105 hover:shadow-2xl transition-transform">
    <img
      src= {founderImg}
      alt="Hero"
      className="rounded-xl w-full h-[380px] object-cover"
    />
  </div>

  {/* Small box directly below */}
  <div className="mt-4 bg-[#f5c7d1] rounded-2xl px-4 py-3 text-sm border border-gray-200 flex flex-col md:flex-row md:items-center md:justify-between">
  <div>
    <p className="font-medium text-base md:text-lg">Our 6-step journey</p>
    <p className="text-gray-500 text-sm md:text-base">
      Discovery, Concept, Visualize, Specify, Build, Style. <br />
      Seamless and transparent.
    </p>
  </div>
  <button className="mt-2 md:mt-0 bg-[#ff80a0] font-semibold text-gray-800 px-4 py-3 rounded-lg text-xs md:text-sm hover:bg-pink-600">
    See how it works
  </button>
</div>


</div>
      </section>




      <section className="max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Row: Title + Subtitle (Left) & Tags (Right) */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10">
        {/* Left Side */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">
            Founder
          </h1>
          <p className="text-[#77656c] font-medium mt-1">
            A personal note from our principal designer.
          </p>
        </div>

        {/* Right Side (Tags) */}
        <div className="flex flex-wrap justify-start md:justify-end gap-3">
          <span className="bg-[#f5c7d1] text-gray-700 text-sm font-medium px-4 py-1 rounded-full flex items-center gap-2">
            <PiMedalLight />
               A-List 2024
          </span>
          <span className="bg-[#f5c7d1] text-gray-700 text-sm font-medium px-4 py-1 rounded-full flex items-center gap-2">
            <LuLeaf />
 Conscious Materials
          </span>
          <span className="bg-[#f5c7d1] text-gray-700 text-sm font-medium px-4 py-1 rounded-full flex items-center gap-2">
            <Ruler className="h-4 w-4"/> Detail-first
          </span>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left Side (Image) */}
        <div className="flex-1">
          <div className="relative rounded-3xl overflow-hidden">
            <img
              src={founderImg}
              alt="Founder"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-white text-gray-800 text-sm font-medium rounded-full px-4 py-1 flex items-center gap-2 shadow">
              <span>👤</span> Founder & Principal
            </div>
          </div>
        </div>

        {/* Right Side (Info Card) */}
        <div className="flex-1 bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sm:p-8 flex flex-col justify-between">
          {/* Founder Info */}
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
              Rishabh Bhardwaj
            </h2>
            <p className="text-sm text-gray-500 font-medium mt-1">
              Founder & Principal Designer
            </p>

            <p className="text-gray-700 mt-4 leading-relaxed text-sm sm:text-base">
              <strong>
                Rishabh founded Pentagram Expert to bring calm, crafted luxury
              </strong>{" "}
              to urban homes. g is approach blends architectural discipline with
              an instinct for warmth—high-performance materials, bespoke
              millwork, and considered light. ge leads every project from the
              first conversation to final styling so the design intention stays
              intact.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-4 mt-6">
              <div className="bg-rose-50 rounded-xl p-4 flex flex-col items-center text-center flex-1 min-w-[120px]">
                <span className="text-lg font-semibold text-gray-900">
                  10+ yrs
                </span>
                <span className="text-xs text-gray-500">
                  Residential Expertise
                </span>
              </div>
              <div className="bg-rose-50 rounded-xl p-4 flex flex-col items-center text-center flex-1 min-w-[120px]">
                <span className="text-lg font-semibold text-gray-900">
                  120+
                </span>
                <span className="text-xs text-gray-500">Projects Led</span>
              </div>
              <div className="bg-rose-50 rounded-xl p-4 flex flex-col items-center text-center flex-1 min-w-[120px]">
                <span className="text-lg font-semibold text-gray-900">8</span>
                <span className="text-xs text-gray-500">Cities Served</span>
              </div>
            </div>

            {/* Quote */}
            <div className="bg-rose-50 rounded-2xl p-4 mt-6">
              <p className="inline-flex gap-2 text-gray-800 text-sm sm:text-base leading-relaxed font-medium">
                 <LuQuote className="mt-1 h-6 w-6" />

“True luxury is effortless—spaces that feel quiet on day one and
                age with grace.”
              </p>
              
            </div>
           <div className="flex items-center mt-2 text-gray-500 text-xs">
  <hr className="flex-grow border-t border-gray-300 mr-2" />
  <span>Rishabh Bhardwaj</span>
</div>

          </div>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 font-medium rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition">
            < GrDocumentText/>  Press Kit
            </button>
            <button className="flex items-center gap-2 px-5 py-2 rounded-lg font-medium bg-[#ff80a0] text-gray-700 text-sm hover:bg-rose-600 transition">
             Message the founder
            </button>
          </div>
        </div>
      </div>
    </section>
    </div>


      {/* Team Section */}
<section className="w-full bg-[#f5c7d1] py-12">
  {/* Inner wrapper keeps content aligned */}
  <div className="max-w-7xl mx-auto px-4">
    <h2 className="text-2xl font-bold mb-2">Meet the Team</h2>
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-6">
      {/* Left Text */}
      <p className="text-gray-600 text-base md:text-lg">
        Multidisciplinary designers, project managers, and craftspeople.
      </p>

      {/* Right Tags */}
      <div className="flex flex-wrap text-sm text-gray-700 justify-start md:justify-end gap-2">
        <span className="flex items-center py-1 rounded-full">
          <Palette className="w-4 h-4 mr-1" /> Interior Design
        </span>
        <span className="inline-flex gap-2 px-3 py-1 rounded-full"> <img src={virtualm} alt=""  /> 3D Visualization</span>
        <span className="inline-flex gap-1 px-3 py-1 rounded-full"><img src={mod} alt="" />Modular</span>
        <span className="inline-flex px-3 py-1 rounded-full"><img src={site} alt="" /> Site Ops</span>
      </div>
    </div>

    {/* Team Grid */}
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
      {[
        {
          name: "Ananya Mehta",
          role: "Design Lead",
          img: t1,
        },
        {
          name: "Arjun Singh",
          role: "Project Architect",
          img: t2,
        },
        {
          name: "Mira Kapoor",
          role: "3D Visualization",
          img: t3,
        },
        {
          name: "Rahul Nair",
          role: "Project Manager",
          img: t4,
        },
        {
          name: "Sara D’souza",
          role: "Stylist",
          img: t5,
        },
        {
          name: "Kunal Verma",
          role: "Lead Carpenter",
          img: t6,
        },
        {
          name: "Priya Rao",
          role: "Procurement",
          img: t7,
        },
        {
          name: "Dev Malhotra",
          role: "Site Engineer",
          img: t8,
        },
      ].map((member, idx) => (
        <div
          key={idx}
          className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition"
        >
          <img
            src={member.img}
            alt={member.name}
            className="w-full h-48 object-cover"
          />
          <div className="p-3 flex justify-between items-center">
            <p className="font-medium text-gray-900">{member.name}</p>
            <p className="text-sm text-gray-500">{member.role}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

<div className="w-full bg-white px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-semibold text-gray-900">What clients say</h2>
        <p className="text-gray-500 text-sm mt-1">Real homeowners. Thoughtful reviews.</p>

        {/* Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="rounded-2xl border border-gray-200 p-5 shadow-sm bg-white">
              <div className="flex mb-3">
 <div className="flex mb-3">
  {Array.from({ length: 5 }).map((_, i) => (
    <Star
      key={i}
      className={`w-5 h-5 ${
        i < t.stars ? "fill-white text-black" : "text-gray-400"
      }`}
    />
))}
</div>





              </div>
              <p className="text-gray-900 text-sm">{t.text}</p>

              <div className="flex items-center mt-4">
                <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full" />
                <div className="ml-3">
                  <p className="font-medium text-gray-900 text-sm">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Bar */}
        <div className="mt-10 flex flex-col md:flex-row items-center justify-between border border-gray-200 rounded-xl p-5">
          <p className="text-gray-600  text-sm mb-3 md:mb-0">
            <span className="font-semibold text-gray-800">
            Ready to start your project? </span> <br /> <span className="text-[#a18791] font-medium">Share your floor plan for a tailored proposal within 48 hours. </span>
          </p>
          <div className="flex gap-3">
            <button className=" flex gap-2 px-4 py-2 border rounded-lg text-sm text-gray-700 hover:bg-gray-100">
             <LuUpload /> Share floor plan
            </button>
            <button className="px-4 py-2 rounded-lg text-sm bg-[#ff80a0] text-gray-800 font-semibold hover:bg-pink-600">
              Book consultation
            </button>
          </div>
        </div>
      </div>
    </div>


</>
  );
}
