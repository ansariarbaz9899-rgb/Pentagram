import React, { forwardRef } from "react";
import StarsIcon from "../icons/StarsIcon";
import heroImg1 from "../assets/Img/1.svg";
import heroImg2 from "../assets/Img/2.svg";
import heroImg3 from "../assets/Img/3.svg";
import { Shield, Bell } from "lucide-react";

const Card = ({ image, title, subtitle, captionIcon, caption }) => {
  return (
    <article className="bg-white rounded-2xl shadow-[0_6px_18px_rgba(0,0,0,0.06)] overflow-hidden border border-gray-100">
      <div className="h-40 md:h-44 lg:h-48 w-full overflow-hidden bg-gray-50">
        <img
          src={image}
          alt="card visual"
          className="w-full h-full object-cover object-center"
          draggable={false}
        />
      </div>

      <div className="p-5 md:p-6">
        <h3 className="text-base md:text-lg font-semibold text-gray-900 leading-tight">{title}</h3>
        <p className="mt-2 text-sm md:text-sm text-gray-500 leading-relaxed">{subtitle}</p>

        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-3 text-sm text-[#bfafb6]">
          <span className="w-5 h-5 flex-none" aria-hidden>
            {captionIcon}
          </span>
          <span className="truncate">{caption}</span>
        </div>
      </div>
    </article>
  );
};

// Wrap with forwardRef to receive ref from parent
const ThreeCardsHero = forwardRef((props, ref) => {
  return (
    <section ref={ref} className="max-w-7xl mx-auto px-6 md:px-8 py-10 scroll-mt-20">
      <header className="mb-6 md:mb-8">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">What to expect</h2>
        <p className="mt-2 text-sm text-gray-500">Concise highlights with lifestyle imagery</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        <Card
          image={heroImg1}
          title="Curated selections"
          subtitle="Finishes and fittings handpicked for longevity and style."
          captionIcon={<StarsIcon className="w-4 h-4 me-2 text-[#bfafb6]" />}
          caption="Premium sourcing"
        />

        <Card
          image={heroImg2}
          title="Weekly updates"
          subtitle="Track progress and decisions in your project space."
          captionIcon={<Bell className="w-4 h-4 text-[#bfafb6]" />}
          caption="Stay informed"
        />

        <Card
          image={heroImg3}
          title="Assured quality"
          subtitle="5-year warranty on modulars and defect liability support."
          captionIcon={<Shield className="w-4 h-4 text-[#bfafb6]" />}
          caption="5-year warranty"
        />
      </div>
    </section>
  );
});

export default ThreeCardsHero;
