import React from "react";
import heroImg from "../assets/Img/mag.svg"; // replace with your image
import { Sparkles } from "lucide-react";
import authorImg from "../assets/Img/client 1.svg"
import author1 from "../assets/Img/client 3.svg"
import author2 from "../assets/Img/avatar2.svg"
import author3 from "../assets/Img/client 2.svg"
import author4 from "../assets/Img/avatar4.svg"
import author5 from "../assets/Img/avatar5.svg"
import author6 from "../assets/Img/client 1.svg"
import p1 from "../assets/Img/p1.svg"
import p2 from "../assets/Img/p2.svg"
import p3 from "../assets/Img/p3.svg"
import p4 from "../assets/Img/p4.svg"
import p5 from "../assets/Img/p5.svg"
import p6 from "../assets/Img/p6.svg"
import p7 from "../assets/Img/p7.svg"
import p8 from "../assets/Img/p8.svg"
import p9 from "../assets/Img/p9.svg"
import p10 from "../assets/Img/p10.svg"


export default function MagazineSection() {
  const highlights = [
    {
      title: "The 2025 palette: soft greys, blush oak, mineral whites",
      desc: "How to build timeless schemes that age gracefully with subtle warmth.",
    },
    {
      title: "Layouts that breathe in compact city homes",
      desc: "Planning moves that unlock light, storage and flow without heavy civil work.",
    },
    {
      title: "Materials deep dive: veined stones vs. microcement",
      desc: "Use-cases, maintenance, and where each finish truly shines.",
    },
  ];
   const editorsPicks = [
    {
      tag: "Materials",
      title: "Finishes that elevate modular kitchens",
      time: "5 min",
      img: p2,
    },
    {
      tag: "Guide",
      title: "Wardrobe systems that actually stay organized",
      time: "6 min",
      img: p3,
    },
    {
      tag: "Layouts",
      title: "Small space living rooms, 3 layout wins",
      time: "4 min",
      img: p4,
    },
  ];

  const latestArticles = [
    {
      tag: "Styling",
      label: "Trends",
      title: "Quiet luxury: 8 styling moves we actually use",
      author: "Aarav Shah",
      time: "8 min",
      img: p5,
      avatar: author1,
    },
    {
      tag: "Guide",
      title: "Designing a home office that prevents burnout",
      author: "Neel Gupta",
      time: "5 min",
      img: p6,
      avatar: author2,
    },
    {
      tag: "Lighting",
      title: "Layered lighting: getting the balance right",
      author: "Rhea Sen",
      time: "9 min",
      img: p7,
      avatar: author3,
    },
    {
      tag: "Materials",
      title: "Tadelakt in Indian homes: what to know",
      author: "Meera Iyer",
      time: "7 min",
      img: p8,
      avatar: author4,
    },
    {
      tag: "Projects",
      label: "Family",
      title: "Playful without noise: a kid’s room we love",
      author: "Tanu Rao",
      time: "6 min",
      img: p9,
      avatar: author5,
    },
    {
      tag: "Sustainability",
      title: "Materials with a conscience: sourcing right",
      author: "Mira Kapoor",
      time: "10 min",
      img: p10,
      avatar: author6,
    },
  ];

  return (
    <>
    <section className="max-w-6xl mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-10 items-start">
        {/* Left Side - Featured Article */}
        <div>
          <span className=" flex gap-1 text-sm font-medium text-gray-600 bg-[#f5c7d1] rounded-full px-3 py-1 mb-3">
            <Sparkles className=" w-4 h-4"/> Magazine
          </span>

          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 leading-snug mb-3">
            Insights on luxury interiors, materials and calm living
          </h2>

          <p className="text-gray-500 text-sm mb-5">
            A curated journal of projects, methods, and product curation—updated
            weekly.
          </p>

          {/* Image */}
          <div className="rounded-2xl overflow-hidden">
            <img
              src={heroImg}
              alt="Luxury Interiors"
              className="w-full h-64 md:h-80 object-cover"
            />
          </div>

          {/* Author info */}
         
          
          
          <div className="flex items-center gap-2 mt-4 text-xs text-gray-500">
             <img
              src={authorImg}
              alt="Mira Kapoor"
              className=" w-8 h-8 rounded-full object-cover border"
            />
            <span className="font-medium text-gray-900">By Mira Kapoor</span>
            <span>· 7 min read</span>
            <span>· Feb 12</span>
          </div>
        </div>

        {/* Right Side - Highlights */}
        <div className="flex flex-col gap-4">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#f5c7d1] rounded-xl p-4 hover:shadow-sm cursor-pointer transition"
            >
              <h3 className="text-sm font-medium text-gray-900">
                {item.title}
              </h3>
              <p className="text-xs text-gray-600 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="max-w-7xl mx-auto px-4 py-10">
      {/* Editors Picks */}
      <div className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Editor’s picks</h2>
          <button className="text-sm text-pink-600 font-medium hover:underline">
            See all
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Left - Featured big card */}
          <div className="relative rounded-2xl overflow-hidden shadow-sm">
            <img
              src={p1}
              alt="Featured"
              className="w-full h-64 md:h-80 object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent text-white">
              <span className="bg-white/20 text-xs px-2 py-1 rounded-md">
                Guide · Planning
              </span>
              <h3 className="text-lg font-semibold mt-2">
                A calm-first approach to designing primary bedrooms
              </h3>
              <p className="text-xs text-gray-200">
                Lighting layers, closet logic, and noise control for truly
                restorative spaces.
              </p>
              <p className="text-xs mt-1">By Rhea Sen · 6 min</p>
            </div>
          </div>

          {/* Right - Smaller stacked list */}
          <div className="flex flex-col gap-4">
            {editorsPicks.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 bg-pink-50 rounded-xl p-3 hover:shadow-sm"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-20 h-20 rounded-lg object-cover"
                />
                <div>
                  <span className="text-xs text-pink-600">{item.tag}</span>
                  <h4 className="text-sm font-medium text-gray-900 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-500">{item.time} read</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Latest Articles + Sidebar */}
      <div className="grid md:grid-cols-4 gap-6">
        {/* Articles grid */}
        <div className="md:col-span-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestArticles.map((art, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition"
            >
              <img
                src={art.img}
                alt={art.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <span className="text-xs font-medium text-pink-600">
                  {art.tag}
                </span>
                {art.label && (
                  <span className="ml-2 text-xs text-gray-500">{art.label}</span>
                )}
                <h3 className="text-sm font-semibold mt-2">{art.title}</h3>
                <div className="flex items-center gap-2 mt-3">
                  <img
                    src={art.avatar}
                    alt={art.author}
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  <p className="text-xs text-gray-600">
                    {art.author} · {art.time}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-6">
          <div>
            <h4 className="text-sm font-semibold mb-2">Popular topics</h4>
            <div className="flex flex-wrap gap-2">
              {["Layouts", "Kitchen", "Wardrobes", "Lighting", "Materials", "Styling"].map(
                (t, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-3 py-1 bg-gray-100 rounded-full text-gray-700"
                  >
                    {t}
                  </span>
                )
              )}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-2">Latest news</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>
                Pentagram Expert wins IF Design Award{" "}
                <span className="text-gray-400 text-xs">· 2d ago</span>
              </li>
              <li>
                New material library now open{" "}
                <span className="text-gray-400 text-xs">· 1w ago</span>
              </li>
            </ul>
          </div>

          <div className="p-4 border rounded-xl">
            <h4 className="text-sm font-semibold mb-2">Subscribe</h4>
            <p className="text-xs text-gray-500 mb-3">
              Monthly digest of new stories and studio updates.
            </p>
            <input
              type="email"
              placeholder="Your email"
              className="w-full border rounded-lg px-3 py-2 text-sm mb-2"
            />
            <button className="w-full bg-pink-500 text-white py-2 rounded-lg text-sm font-medium">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="mt-10 p-6 bg-gray-50 rounded-xl flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <p className="text-sm text-gray-600">
          Have a topic you want us to cover? Send your question—our editors will
          pick a few for deep dives each month.
        </p>
        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-lg border text-sm">
            Pitch story
          </button>
          <button className="px-4 py-2 rounded-lg bg-pink-500 text-white text-sm">
            Book consultation
          </button>
        </div>
      </div>
    </section>
    </>
  );
}
