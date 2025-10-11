import React from "react";
import { ShoppingBag, Clock, Palette, Ruler, Star } from "lucide-react";
import service1 from "../assets/Img/a1.svg";
import service2 from "../assets/Img/a2.svg";
import service3 from "../assets/Img/a3.svg";
import service4 from "../assets/Img/a4.svg";
import service5 from "../assets/Img/a5.svg";
import service6 from "../assets/Img/a6.svg";
import { HiOutlineHomeModern } from "react-icons/hi2";
import { LuBedDouble } from "react-icons/lu"; 
import { HiOutlineSquare3Stack3D } from "react-icons/hi2"; 
import { IoWalletOutline } from "react-icons/io5"; 
import { IoCalendarNumberOutline } from "react-icons/io5"; <IoCalendarNumberOutline />
import howitworks01 from "../assets/Img/howitworks01.svg";
import howitworks02 from "../assets/Img/howitworks02.svg";
import howitworks03 from "../assets/Img/howitworks03.svg";
import howitworks04 from "../assets/Img/howitworks04.svg";
import fp1 from "../assets/Img/fp1.svg";
import fp2 from "../assets/Img/fp2.svg";
import fp3 from "../assets/Img/fp3.svg";
import l1 from "../assets/Img/l1.svg";
import l2 from "../assets/Img/l2.svg";


import { GoRocket } from "react-icons/go";

import { LuChefHat } from "react-icons/lu";
import { LiaCubesSolid } from "react-icons/lia";

import { LuLamp } from "react-icons/lu";
import { MdOutlineFileUpload } from "react-icons/md";








export default function ServiceMain() {
  const services = [
    {
      image: service1,
      title: "Design Consultation",
      subtitle: "60–90 mins • Virtual or On-site",
      tags: ["Style & palette mapping", "Layout audit", "Budget roadmap"],
      buttons: [
        { label: "View scope", variant: "secondary" },
        { label: "Book now", variant: "primary" },
      ],
      icon: <Clock className="w-4 h-4 text-gray-500" />,
    },
    {
      image: service2,
      title: "Luxury Bespoke Package",
      subtitle: "Tailored finishes & detailing",
      tags: ["Custom furniture", "Material curation", "Art & styling"],
      buttons: [
        { label: "See inclusions", variant: "secondary" },
        { label: "Request proposal", variant: "primary" },
      ],
      icon: <Palette className="w-4 h-4 text-gray-500" />,
    },
    {
      image: service3,
      title: "Contemporary Turnkey",
      subtitle: "Design-to-execution",
      tags: ["3D renders", "Site management", "Quality checks"],
      buttons: [
        { label: "View timeline", variant: "secondary" },
        { label: "Start project", variant: "primary" },
      ],
      icon: <GoRocket className="w-4 h-4 text-gray-500" />,
    },
    {
      image: service4,
      title: "Modular Kitchens",
      subtitle: "Factory-finished precision",
      tags: ["Hardware by top brands", "Moisture resistant", "5-year warranty"],
      buttons: [
        { label: "Explore layouts", variant: "secondary" },
        { label: "Get quote", variant: "primary" },
      ],
      icon: <LuChefHat className="w-4 h-4 text-gray-500" />,
    },
    {
      image: service5,
      title: "Wardrobes & Storage",
      subtitle: "Space-optimized solutions",
      tags: ["Custom internals", "Soft-close", "Easy maintenance"],
      buttons: [
        { label: "View finishes", variant: "secondary" },
        { label: "Get quote", variant: "primary" },
      ],
      icon: <LiaCubesSolid className="w-4 h-4 text-gray-500" />,
    },
    {
      image: service6,
      title: "False Ceilings & Lighting",
      subtitle: "Ambient + task lighting plans",
      tags: ["Cove & spotlights", "Dimmable circuits", "Clean execution"],
      buttons: [
        { label: "See options", variant: "secondary" },
        { label: "Add to scope", variant: "primary" },
      ],
      icon: <LuLamp className="w-4 h-4 text-gray-500" />,
    },
  ];


  const featuredProjectsData = [
    {
      projectTitle: "Penthouse Luxe",
      projectDesc: "Marble, brass, bespoke furniture",
      projectImg: fp1,
    },
    {
      projectTitle: "Scandi Contemporary",
      projectDesc: "Light wood, soft pink accents",
      projectImg: fp2,
    },
    {
      projectTitle: "Signature Kitchen",
      projectDesc: "Marble island with brass lighting",
      projectImg: fp3,
    },
  ];


  const projects = [
    {
      title: "Luxury Signature",
      subtitle: "Marble • Brass • Tailored detailing",
      image: l1, 
      tags: ["Bespoke joinery", "Premium stones", "Curated art"],
      buttons: [
        { label: "View case study", variant: "secondary" },
        { label: "Request proposal", variant: "primary" },
      ],
    },
    {
      title: "Contemporary Clean",
      subtitle: "Minimal • Light woods • Soft pink accents",
      image: l2,
      tags: ["Functional layouts", "Lean detailing", "Durable finishes"],
      buttons: [
        { label: "Explore projects", variant: "secondary" },
        { label: "Start project", variant: "primary" },
      ],
    },
  ];







  const steps = [
    {
      title: "Discovery & Brief",
      desc: "We understand your lifestyle, tastes, and constraints.",
      img: howitworks01,
    },
    {
      title: "Concept & Palette",
      desc: "Visual directions across luxury and contemporary tracks.",
      img: howitworks02,
    },
    {
      title: "3D Renders",
      desc: "Photo-real visuals to refine details before execution.",
      img: howitworks03,
    },
    {
      title: "Execution & Handover",
      desc: "Project-managed build with quality checks and warranty.",
      img: howitworks04,
    },
  ];










  return (
    <>
      {/* ---------- Hero Section ---------- */}
      <section className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between gap-10 px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        {/* Left Section */}
        <div className="flex-1 space-y-5 text-center md:text-left">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 bg-pink-50 text-gray-700 text-xs sm:text-sm font-medium px-4 py-1 rounded-full mx-auto md:mx-0">
            <span className="text-pink-600 font-semibold">Luxury</span> • Contemporary • Modular
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-snug sm:leading-tight">
            Interiors that feel effortless—
            <br className="hidden sm:block" />
            <span className="text-gray-800 font-bold">and unmistakably yours</span>
          </h1>

          {/* Subtext */}
          <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-lg mx-auto md:mx-0">
            A curated design practice for upscale residences. We blend soft pink accents,
            light neutrals, and crafted details with precise modular execution.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4">
            <button className="bg-[#ff80a0] font-semibold px-4 sm:px-5 py-2 rounded-xl hover:bg-gray-300 transition">
              Book consultation
            </button>
            <button className="bg-pink-100 text-gray-700 font-semibold px-4 sm:px-5 py-2 rounded-xl hover:bg-pink-200 transition">
              Instant estimate
            </button>
            <button className="bg-pink-100 text-gray-700 font-semibold px-4 sm:px-5 py-2 rounded-xl hover:bg-pink-200 transition flex items-center gap-2">
              <ShoppingBag size={16} />
              Store
            </button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 sm:gap-6 pt-4">
            {[
              { value: "4.9/5", label: "Client rating" },
              { value: "300+ homes", label: "Delivered" },
              { value: "15–45 days", label: "Project timelines" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white border rounded-2xl shadow-sm px-4 sm:px-5 py-3 text-center flex flex-col flex-1 sm:flex-none min-w-[110px]"
              >
                <span className="text-base sm:text-lg font-semibold text-gray-900">{stat.value}</span>
                <span className="text-gray-500 text-xs sm:text-sm">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Section */}
        <div className="flex-1 flex flex-col items-center w-full">
          {/* Main Image */}
          <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm">
            <img
              src="/src/assets/Img/servicemain.svg"
              alt="Signature Living"
              className="w-full h-auto object-cover rounded-2xl sm:rounded-3xl"
            />
            <span className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-pink-50 text-gray-700 text-xs sm:text-sm font-semibold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">
              Signature Living
            </span>
          </div>

          {/* Thumbnails Row */}
          <div className="w-full flex flex-wrap justify-between mt-4 gap-2 sm:gap-4">
            {[
              { src: "/src/assets/Img/servicebedroom.svg", label: "Bedroom" },
              { src: "/src/assets/Img/servicekitchen.svg", label: "Kitchen" },
              { src: "/src/assets/Img/serviceward.svg", label: "Wardrobe" },
            ].map((thumb, i) => (
              <div key={i} className="relative w-[32%] sm:w-[31%] aspect-[4/3] rounded-xl overflow-hidden">
                <img src={thumb.src} alt={thumb.label} className="w-full h-full object-cover" />
                <span className="absolute bottom-2 left-2 bg-pink-50 text-gray-700 text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full">
                  {thumb.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Our Services Section ---------- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Heading */}
        <div className=" mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Our services
          </h2>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Choose a package or mix-and-match modules—always elevated, always precise.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="  rounded-3xl overflow-hidden shadow-sm  duration-500 flex flex-col hover:scale-101 hover:shadow-2xl transition-transform"
            >
              {/* Image */}
              <div className="relative w-full h-48 sm:h-52 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-grow space-y-3">

              <h3 className="text-lg font-semibold text-gray-900">
                  {service.title}
                </h3>

                <div className="flex items-center gap-2 text-gray-600 text-sm">
                  {service.icon}
                  <span>{service.subtitle}</span>
                </div>

               

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-[#fffdfc] text-gray-700 text-xs font-medium px-3 py-1 rounded-full hover:"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap gap-3 pt-3 mt-auto">
                  {service.buttons.map((btn, i) => (
                    <button
                      key={i}
                      className={`px-4 py-2 text-sm font-semibold rounded-xl transition ${
                        btn.variant === "primary"
                          ? "bg-[#ff80a0] text-gray-700 hover:bg-gray-200"
                          : "bg-pink-50 text-gray-800 hover:bg-pink-100"
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    

 
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
      {projects.map((project, index) => (
        <div
          key={index}
          className="bg-pink-50 rounded-3xl overflow-hidden p-4 flex flex-col  shadow-sm  hover:scale-101 hover:shadow-2xl transition-transform"
        >
          <div className=" font-bold text-[#4a4a4a] flex items-center justify-between mb-3">
    <div >{project.title}</div>
    <div className="text-sm">{project.subtitle}</div>
  </div>

          <div className="w-full h-48 sm:h-52 rounded-lg overflow-hidden mb-3 ">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag, i) => (
              <span
                key={i}
                className="bg-white text-gray-800 text-xs font-medium px-3 py-1 rounded-xl"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 mt-auto">
            {project.buttons.map((btn, i) => (
              <button
                key={i}
                className={`px-4 py-2 text-sm font-semibold rounded-xl transition ${
                  btn.variant === "primary"
                    ? "bg-[#ff80a0] text-gray-700 hover:bg-pink-400"
                    : "text-gray-700 hover:text-gray-900"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>











    <div className="font-sans text-black">
      {/* Transparent Pricing Section */}
      <section className=" py-12">
  <div className="max-w-7xl mx-auto px-4">
    <h2 className="text-3xl font-bold mb-2">Transparent pricing</h2>
    <p className="mb-6 font-bold text-[#6e6267]">
      Answer a few questions and get a tailored estimate instantly.
    </p>

    {/* Wrapper box */}
    <div className="border border-gray-200 rounded-3xl p-6 bg-white">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

    {/* Property size with icon */}
    <div className="relative">
      <HiOutlineHomeModern size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2" />
      <input
        type="text"
        placeholder="Property size (sqft)"
        className="p-3 pl-12 border border-gray-200 rounded-xl w-full text-black placeholder-black font-bold"
      />
    </div>

    {/* Rooms to design */}
    <div className="relative">
      <LuBedDouble size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2" />
      <input
        type="text"
        placeholder="Rooms to design"
        className="p-3 pl-12 border border-gray-200 rounded-xl w-full text-black placeholder-black font-bold"
      />
    </div>

    {/* Finish level */}
    <div className="relative">
      <HiOutlineSquare3Stack3D size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2" />
      <input
        type="text"
        placeholder="Finish level"
        className="p-3 pl-12 border  border-gray-200 rounded-xl w-full text-black placeholder-black font-bold"
      />
    </div>

    {/* Budget range */}
    <div className="relative">
      <IoWalletOutline size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2" />
      <input
        type="text"
        placeholder="Budget range"
        className="p-3 pl-12 border border-gray-200 rounded-xl w-full text-black placeholder-black font-bold"
      />
    </div>

    {/* Target timeline */}
    <div className="relative">
      <IoCalendarNumberOutline size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2" />
      <input
        type="text"
        placeholder="Target timeline"
        className="p-3 pl-12 border border-gray-200 rounded-xl w-full text-black placeholder-black font-bold"
      />
    </div>

    {/* Button */}
    <button className="bg-[#ff80a0] text-gray-700 font-medium rounded-lg p-3 hover:bg-pink-200">
      Calculate estimate
    </button>

  </div>
</div>

  </div>
</section>


      {/* How it Works Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-2">How it works</h2>
          <p className="text-gray-600 mb-10">
            A modern, guided journey from inspiration to installation.
          </p>
         
          <div className="grid md:grid-cols-4 gap-6">
      {steps.map((item, index) => (
        <div key={index} className=" rounded-3xl overflow-hidden shadow-sm">
          <img src={item.img} alt={item.title} className="w-full" />
          <div className="p-4">
            <h3 className="font-semibold mb-2">{item.title}</h3>
            <p className="text-sm text-gray-600">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>

        </div>
      </section>

      {/* Featured Projects */}
      <section className=" py-16">
      <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-3xl font-bold mb-2">Featured projects</h2>
      <p className="text-gray-600 mb-10">
        A glimpse into our latest luxury and contemporary homes.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {featuredProjectsData.map((projectItem, projectIndex) => (
          <div
            key={projectIndex}
            className=" rounded-3xl overflow-hidden shadow-sm"
          >
            <img
              src={projectItem.projectImg}
              alt={projectItem.projectTitle}
              className="w-full"
            />
            <div className="p-4">
              <h3 className="font-semibold">{projectItem.projectTitle}</h3>
              <p className="text-sm text-gray-600">{projectItem.projectDesc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-[#f5c7d1] ">
  <div className="mx-auto max-w-7xl px-4">
    <div className="  rounded-xl   flex flex-col md:flex-row  gap-6">
      
      <div className=" flex-1 p-4 border bg-white rounded-3xl" >
        
        <p className="text-2xl font-bold">300+ Homes</p>
        <p className="text-gray-600"> Delivered across cities</p>
      </div>

      <div className="flex-1 p-4 border bg-white rounded-3xl">
        <p className="text-2xl font-bold">4.9/5</p>
        <p className="text-gray-600">Average client rating</p>
      </div>

      <div className="flex-1 p-4 border bg-white rounded-3xl">
        <p className="text-2xl font-bold">45 days</p>
        <p className="text-gray-600">Typical turnkey timeline</p>
      </div>

      <div className="flex-1 p-4 border bg-white rounded-3xl">
        <p className="text-2xl font-bold">5 yrs</p>
        <p className="text-gray-600">Warranty on modular</p>
      </div>

    </div>
  </div>
</section>



      {/* CTA Section */}
      <section className="py-12">
  <div className="max-w-7xl mx-auto px-6">
    <div className="flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
      
      {/* Heading + Text */}
      <div>
        <h3 className="text-xl font-semibold mb-2">Let’s design your home</h3>
        <p className="text-gray-600">
          Share your requirements and receive a tailored proposal within 24 hours.
        </p>
      </div>

      {/* Buttons */}
      <div className="flex gap-4">
        <button className=" inline-flex gap-1 border border-gray-300 px-6 py-3 rounded-xl bg-pink-50">
         <MdOutlineFileUpload  size={25} className="text-gray-700"/> Share floor plan
        </button>
        <button className="bg-[#ff80a0] text-gray-700 px-6 py-3 rounded-xl hover:bg-pink-600">
          Book consultation
        </button>
      </div>
    </div>
  </div>
</section>

    </div>
  



























    </>

    















  );

  
}
