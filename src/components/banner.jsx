import React from "react";
import b1 from "../assets/Img/b1.jpeg";
import b2 from "../assets/Img/b2.jpeg";
import b3 from "../assets/Img/b3.jpeg";
import b4 from "../assets/Img/b4.jpeg";

const banners = [
  { id: 1, image: b1 },
  { id: 2, image: b2 },
  { id: 3, image: b3 },
  { id: 4, image: b4 },
];

export default function BannerCarousel() {
  return (
    <div className="relative overflow-hidden w-full bg-white py-6">
      {/* Track wrapper */}
      <div className="flex w-max animate-marquee-continuous">
        {/* First + Duplicate set */}
        {[...banners, ...banners].map((banner, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-[360px] aspect-square flex items-center justify-center bg-white rounded-xl shadow-md border border-gray-100 mx-3 overflow-hidden"
          >
            <img
              src={banner.image}
              alt={`Banner ${banner.id}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Fade edges */}
      <div className="pointer-events-none absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-white to-transparent"></div>
      <div className="pointer-events-none absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-white to-transparent"></div>
    </div>
  );
}
