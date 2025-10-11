import React from "react";
import { CheckCircle2, Ruler, Package, ShieldCheck, Clock, Award } from "lucide-react";
import kitchen from "../assets/Img/k.svg"
export default function ModularInteriors() {
  return (
    <div className="font-sans bg-white text-gray-800">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 py-12 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <span className="inline-block bg-pink-100 text-pink-600 text-sm font-medium px-3 py-1 rounded-full mb-4">
            Modular Journey
          </span>
          <h1 className="text-4xl font-bold mb-4 leading-snug">
            Your modular interiors, delivered with precision
          </h1>
          <p className="text-gray-600 mb-6">
            A concise, end-to-end path from brief to handover—transparent pricing, dependable timelines, and finishes that last.
          </p>
          <div className="flex gap-4">
            <button className="px-5 py-3 bg-pink-500 hover:bg-pink-600 text-white rounded-lg font-medium">
              Get a quick quote
            </button>
            <button className="px-5 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50">
              Book consultation
            </button>
          </div>
        </div>
        <div>
          <img
            src= {kitchen}
            alt="Kitchen"
            className="rounded-2xl shadow-md"
          />
        </div>
      </section>

      {/* Steps Section */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <h2 className="text-2xl font-semibold mb-10 text-gray-800">
            Three steps, zero stress
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-pink-500 font-semibold mb-2">01 · Discover</h3>
              <p className="text-gray-700 font-medium mb-2">Brief, measure, materials</p>
              <p className="text-gray-600 text-sm">
                Onsite measure, layout options, finish samples; lock scope and timeline.
              </p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-pink-500 font-semibold mb-2">02 · Build</h3>
              <p className="text-gray-700 font-medium mb-2">Precision manufacturing</p>
              <p className="text-gray-600 text-sm">
                Modules CNC made, edge banded, QA checked; site made ready in parallel.
              </p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-pink-500 font-semibold mb-2">03 · Install</h3>
              <p className="text-gray-700 font-medium mb-2">Clean, fast handover</p>
              <p className="text-gray-600 text-sm">
                2-5 day install, snag list closure, warranty activation, easy maintenance guide.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="font-semibold text-gray-800">15–25 days</p>
              <p className="text-sm text-gray-600">Typical project duration</p>
            </div>
            <div>
              <p className="font-semibold text-gray-800">10 | year</p>
              <p className="text-sm text-gray-600">Structure warranty</p>
            </div>
            <div>
              <p className="font-semibold text-gray-800">IPQC</p>
              <p className="text-sm text-gray-600">In-process quality checks</p>
            </div>
            <div>
              <p className="font-semibold text-gray-800">ISO shop</p>
              <p className="text-sm text-gray-600">Certified manufacturing</p>
            </div>
          </div>
        </div>
      </section>

      {/* What You Get Section */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <h2 className="text-2xl font-semibold mb-10 text-gray-800">What you get</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3 p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
              <Ruler className="w-6 h-6 text-pink-500" />
              <div>
                <p className="font-medium">Detailed site measure</p>
                <p className="text-sm text-gray-600">As-built drawings for accurate manufacturing.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
              <Package className="w-6 h-6 text-pink-500" />
              <div>
                <p className="font-medium">Factory-built modules</p>
                <p className="text-sm text-gray-600">Moisture resistant boards, premium hardware.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
              <ShieldCheck className="w-6 h-6 text-pink-500" />
              <div>
                <p className="font-medium">Assured warranty</p>
                <p className="text-sm text-gray-600">10 year structure, 3 year hardware service support.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
              <CheckCircle2 className="w-6 h-6 text-pink-500" />
              <div>
                <p className="font-medium">Finish selections</p>
                <p className="text-sm text-gray-600">Laminates, veneers, PU, and quartz curated for longevity.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Pricing Section */}
      <section className="bg-pink-50 py-12">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <h2 className="text-2xl font-semibold mb-8">Transparent pricing</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
              <p className="font-medium">Kitchen (L-shape)</p>
              <p className="text-pink-500 font-bold">₹1.8L – 2.6L</p>
            </div>
            <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
              <p className="font-medium">Wardrobe (8 ft)</p>
              <p className="text-pink-500 font-bold">₹85k – 1.4L</p>
            </div>
            <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
              <p className="font-medium">TV + Storage</p>
              <p className="text-pink-500 font-bold">₹55k – 95k</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="px-5 py-3 bg-pink-500 hover:bg-pink-600 text-white rounded-lg font-medium">
              Start quick calculator
            </button>
            <button className="px-5 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50">
              Download inclusions
            </button>
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-6 text-sm text-gray-600">
            <div>
              <p className="font-medium text-gray-800">How fast can we start?</p>
              <p>Within 48–72 hours after scope freeze and initial advance.</p>
            </div>
            <div>
              <p className="font-medium text-gray-800">Site readiness?</p>
              <p>Basic civil, flooring, and electrical points should be ready before install.</p>
            </div>
            <div>
              <p className="font-medium text-gray-800">Custom sizes?</p>
              <p>Yes. All modules are made-to-measure from our drawings.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-12 text-center">
        <p className="text-gray-600 mb-4">
          Ready to map your space? Share your layout for a same-day modular estimate.
        </p>
        <div className="flex justify-center gap-4">
          <button className="px-5 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50">
            Refer a friend
          </button>
          <button className="px-5 py-3 bg-pink-500 hover:bg-pink-600 text-white rounded-lg font-medium">
            Book consultation
          </button>
        </div>
      </section>
    </div>
  );
}
