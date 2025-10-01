import React from "react";
import {
  Calendar,
  Clock,
  Video,
  Mail,
  Smartphone,
  ChevronLeft,
} from "lucide-react";
import icon1 from "../icons/shield.png";
import icon2 from "../icons/refer.png";

// Replace with your actual asset
import scheduleImg from "../assets/Img/step3.svg";

export default function Step3Schedule() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="rounded-2xl overflow-hidden border border-gray-200 bg-white">
        {/* Top bar */}
        <div className="bg-[#fff0f3] px-6 py-3 flex items-center justify-between">
          <div className="text-xl font-medium text-gray-800">Step 3 · Schedule & Confirm</div>

          <div className="flex items-center gap-4">
            <button className="text-sm text-gray-700 hover:underline">Save & Exit</button>
            <button className="px-4 py-2 rounded-lg bg-[#ff80a0] text-gray-800 text-sm font-semibold shadow-sm">
              Need Help?
            </button>
          </div>
        </div>

        {/* Main content */}
        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left column */}
          <div className=" md:col-span-2">
            <div className="rounded-xl border border-gray-100 overflow-hidden bg-white">
              <img
                src={scheduleImg}
                alt="Appointment"
                className="w-full h-56 sm:h-64 md:h-72 object-cover"
              />

              <div className="  p-6">
                <span className="inline-flex items-center gap-2 text-sm bg-[#fff0f3] text-[#8b6b73] px-3 py-1 rounded-full">
                  <Calendar className="w-4 h-4" />
                  Scheduling
                </span>

                <h3 className="mt-4 text-lg font-semibold text-gray-900">Review your appointment</h3>
                <p className="mt-2 text-sm text-gray-500">
                  We held your slot. Please verify details, add attendees, and choose how you’d like reminders.
                </p>

                <div className="  mt-5 space-y-4">
                  <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 text-sm bg-[#fffdfc]">
                    <Calendar className=" flex flex-none w-5 h-5 text-gray-600 " />
                    <span>Tue, 12 Dec</span>
                  </div>

                  <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 text-sm bg-[#fffdfc]">
                    <Clock className="w-5 h-5 text-gray-600" />
                    <span>15:30 · 45 min</span>
                  </div>

                  <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 text-sm bg-[#fffdfc]">
                    <Video className="w-5 h-5 text-gray-600" />
                    <span>Zoom link on confirmation</span>
                  </div>

                  <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 text-sm bg-[#fffdfc]">
                    <Clock className="w-5 h-5 text-gray-600" />
                    <span>Time zone: PST</span>
                  </div>

                  {/* Invite guests */}
                  <div className="flex gap-2">
                    <input
                      type="email"
                      placeholder="Type email addresses..."
                      className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-1 focus:ring-pink-200 outline-none"
                    />
                    <button className="px-4 py-2 bg-[#ff80a0] text-white rounded-xl text-sm font-medium">
                      + Add
                    </button>
                  </div>

                  {/* Reminder options */}
                  <div className="flex gap-3 mt-3">
                    <span className="flex items-center gap-2 text-xs bg-[#fff0f3] text-gray-700 px-3 py-1 rounded-full border border-gray-200">
                      <Mail className="w-3 h-3" /> Email reminder: 24h
                    </span>
                    <span className="flex items-center gap-2 text-xs bg-[#fff0f3] text-gray-700 px-3 py-1 rounded-full border border-gray-200">
                      <Smartphone className="w-3 h-3" /> SMS reminder: 1h
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right column */}
          <aside className="rounded-xl border border-gray-100 bg-white p-6">
            <h4 className="text-md font-semibold text-gray-900 mb-4">Your details</h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Full name"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-[#fffdfc] focus:ring-1 focus:ring-pink-200 outline-none"
              />
              <input
                type="email"
                placeholder="Email address"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-[#fffdfc] focus:ring-1 focus:ring-pink-200 outline-none"
              />
              <input
                type="tel"
                placeholder="Phone"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-[#fffdfc] focus:ring-1 focus:ring-pink-200 outline-none"
              />
              <input
                type="text"
                placeholder="Project type"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-[#fffdfc] focus:ring-1 focus:ring-pink-200 outline-none"
              />
            </div>

            <textarea
              placeholder="Notes for the team"
              className="mt-3 w-full min-h-[80px] border border-gray-200 rounded-lg px-3 py-2 text-sm bg-[#fffdfc] focus:ring-1 focus:ring-pink-200 outline-none"
            ></textarea>

            <div className="mt-6">
              <h5 className="text-sm font-semibold text-gray-900 mb-2">Confirmation</h5>
              <div className="flex flex-col gap-2 text-sm text-gray-900">
                <span className="flex gap-1"><img src={icon1} alt="Shield" className=" w-5 h-5" /> No payment required for consultation</span>
                <span className="flex gap-1"><img src={icon2} alt="Shield" className="w-5 h-5" /> Referral credit will auto-apply</span>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 flex items-center justify-center gap-2">
                <ChevronLeft className="w-4 h-4" /> Back
              </button>

              <button className="flex-1 bg-[#ff80a0] text-gray-900 rounded-xl px-4 py-3 text-sm font-medium">
                Confirm & Send Invites
              </button>
            </div>
          </aside>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-pink-400 rounded-full" />
            <span className="w-2 h-2 bg-gray-200 rounded-full" />
            <span className="w-2 h-2 bg-gray-200 rounded-full" />
          </div>

          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-[#9a7f8a]">
              Add to Calendar (ICS)
            </button>
            <button className="px-4 py-2 bg-[#ff80a0] text-white rounded-lg text-sm">
              Finish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}