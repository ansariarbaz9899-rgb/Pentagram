import React from "react";
import client1 from "../assets/Img/client 1.svg";
import client2 from "../assets/Img/client 2.svg";
import client3 from "../assets/Img/client 3.svg";

const testimonials = [
  {
    name: "Aarav Mehta",
    location: "Bandra, Mumbai",
    text: "Our kitchen transformation was seamless and the finishes are immaculate. Highly recommend.",
    img: client1,
  },
  {
    name: "Riya Kapoor",
    location: "Gurugram",
    text: "Elegant, functional designs delivered on schedule. Love our living space now.",
    img: client2,
  },
  {
    name: "Zoya Iyer",
    location: "Juhu",
    text: "Professional team with refined taste. The process and updates kept us confident throughout.",
    img: client3,
  },
];

export default function ClientReviews() {
  return (
    <section id="testimonials" className="bg-white py-12 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading aligned to left */}
        <h2 className="text-3xl font-semibold text-gray-900 mb-2">What clients say</h2>
        <p className="text-[#bfafb5] font-semibold text-sm mb-8">
          Trusted by homeowners across premium communities
        </p>

        {/* Cards row - responsive grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="border rounded-2xl p-8 shadow-lg bg-white flex"
            >
              {/* Client photo */}
              <div className="flex-shrink-0">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-20 h-20 rounded-full object-cover mr-6"
                />
              </div>

              {/* Client info */}
              <div className="flex flex-col justify-start">
                <p className="font-semibold text-gray-900 text-lg">{t.name}</p>
                <p className="text-gray-600 text-sm mb-4">{t.location}</p>
                <p className="text-gray-700 text-base leading-relaxed">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
       
      </div>
       
    </section>
  );
}
