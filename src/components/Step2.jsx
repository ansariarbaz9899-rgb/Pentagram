import React from "react";
import {
  FileText,
  Grid,
  FileArchive,
  ChevronLeft,
  ChevronRight,
  Save,
  Calendar,
} from "lucide-react";

import conceptImg from "../assets/Img/step2.svg";


export default function Step2Concept() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="rounded-2xl overflow-hidden border border-gray-200 bg-white">
        {/* Top bar */}
        <div className="bg-[#fff0f3] px-6 py-3 flex items-center justify-between">
          <div className="text-xl font-medium text-gray-600">Step 2 · Concept &amp; Design</div>

          <div className="flex items-center gap-4">
            <button className="text-sm font-medium text-gray-700 hover:underline">Save &amp; Exit</button>
            <button className="px-4 py-2 rounded-lg bg-[#ff80a0] text-black text-sm font-semibold shadow-sm">
              Book Consultation
            </button>
          </div>
        </div>

        {/* Main area */}
        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left (content) */}
          <div className="md:col-span-2">
            <div className="rounded-xl border border-gray-100 overflow-hidden bg-white">
              <img
                src={conceptImg}
                alt="Moodboard"
                className="w-full h-56 sm:h-64 md:h-72 object-cover"
                draggable={false}
              />

              <div className="p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-2 text-sm bg-[#fff0f3] text-[#8b6b73] px-3 py-1 rounded-full">
                    <FileText className="w-4 h-4" />
                    Concept
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-gray-900">Moodboards, layouts, and estimates</h3>
                <p className="mt-2 text-sm text-gray-500">
                  We translate your brief into design directions. Review 2–3 concepts with space planning and an
                  updated estimate.
                </p>

                <div className="mt-5 space-y-3">
                  <button className="w-full flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 text-left text-sm bg-[#fffdfc] hover:shadow">
                    <FileText className="w-5 h-5 text-gray-600" />
                    <span>View concept deck (PDF)</span>
                  </button>

                  <button className="w-full flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 text-left text-sm bg-[#fffdfc] hover:shadow">
                    <Grid className="w-5 h-5 text-gray-600" />
                    <span>Floor plan &amp; zoning</span>
                  </button>

                  <button className="w-full flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 text-left text-sm bg-[#fffdfc] hover:shadow">
                    <FileArchive className="w-5 h-5 text-gray-600" />
                    <span>Updated estimate</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right (preferences) */}
          <aside className="rounded-xl border border-gray-100 bg-white p-6">
            <h4 className="text-md font-semibold text-gray-900 mb-4">Quick preferences</h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-lg border border-gray-100 p-3 text-sm bg-[#fffdfc] text-gray-700">
                <div className="text-xs text-gray-500">Primary style</div>
                <div className="mt-1 text-sm font-medium text-gray-800">Modern • Contemporary • Minimal</div>
              </div>

              <div className="rounded-lg border border-gray-100 p-3 text-sm bg-[#fffdfc] text-gray-700">
                <div className="text-xs text-gray-500">Color vibe</div>
                <div className="mt-1 text-sm font-medium text-gray-800">Warm • Neutral • Bold</div>
              </div>

              <div className="rounded-lg border border-gray-100 p-3 text-sm bg-[#fffdfc] text-gray-700">
                <div className="text-xs text-gray-500">Material focus</div>
                <div className="mt-1 text-sm font-medium text-gray-800">Wood • Stone • Glass</div>
              </div>

              <div className="rounded-lg border border-gray-100 p-3 text-sm bg-[#fffdfc] text-gray-700">
                <div className="text-xs text-gray-500">Timeline</div>
                <div className="mt-1 text-sm font-medium text-gray-800">6–8 • 8–12 • 12+ weeks</div>
              </div>
            </div>

            <textarea
              placeholder="Notes for designer (optional)"
              className="font-semibold  mt-2 w-full min-h-[88px] rounded-lg border border-gray-100 bg-[#fffdfc] px-3 py-2 text-sm resize-vertical focus:ring-1 focus:ring-pink-200 outline-none"
            ></textarea>

            <div className="mt-6 flex gap-3">
              <button className="flex-1 border border-gray-200 bg-[#fff0f3] rounded-xl px-4 py-3 text-sm text-gray-700 flex items-center justify-center gap-2">
                <ChevronLeft className="w-4 h-4" />
                Back to Step 1
              </button>

              <button className="flex-1 bg-[#ff80a0] text-gray-900 rounded-xl px-4 py-3 text-sm font-medium flex items-center justify-center gap-2">
                Approve &amp; Continue
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </aside>
        </div>

        {/* Footer / pager + actions */}
        <div className="border-t border-gray-100 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-pink-400 rounded-full" />
            <span className="w-2 h-2 bg-gray-200 rounded-full" />
            <span className="w-2 h-2 bg-gray-200 rounded-full" />
          </div>

          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-[#fff0f3] border border-gray-200 rounded-lg text-sm text-gray-700">Download Brochure</button>
            <button className="px-4 py-2 bg-[#ff80a0] text-gray-900 rounded-lg text-sm">Proceed to Selections</button>
          </div>
        </div>
      </div>
    </div>
  );
}
