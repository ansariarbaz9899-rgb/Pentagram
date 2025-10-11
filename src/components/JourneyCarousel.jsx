import React, { useState } from "react";
import {
  Palette,
  Layers,
  Image as ImageIcon,
  FileText,
  Grid,
  FileArchive,
  Calendar,
  Clock,
  Video,
  Mail,
  Smartphone,
  MapPin,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import jImage from "../assets/Img/j.svg";
import conceptImg from "../assets/Img/step2.svg";
import scheduleImg from "../assets/Img/step3.svg";
import icon1 from "../icons/shield.png";
import icon2 from "../icons/refer.png";
import StarsIcon from "../icons/StarsIcon";

export default function JourneyCarousel() {
  const [current, setCurrent] = useState(0);
  const [attendees, setAttendees] = useState([]);
  const [emailInput, setEmailInput] = useState("");
  const [reminders, setReminders] = useState({ email: true, sms: true });

  const length = 3;

  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? length - 1 : prev - 1));
  const nextSlide = () => setCurrent((prev) => (prev + 1) % length);

  const addEmail = () => {
    const v = emailInput.trim();
    if (!v) return;
    setAttendees((s) => (s.includes(v) ? s : [...s, v]));
    setEmailInput("");
  };

  const removeEmail = (e) => setAttendees((s) => s.filter((x) => x !== e));
  const toggleReminder = (key) =>
    setReminders((r) => ({ ...r, [key]: !r[key] }));

  const arrowColor = "text-gray-600";

  return (
    <div className="relative w-full">
      {[0, 1, 2].map((index) => (
        <div
          key={index}
          className={`transition-opacity duration-500 ${
            index === current
              ? "opacity-100 relative z-10"
              : "opacity-0 absolute top-0 left-0 w-full"
          }`}
        >
          {/* Slide 1 */}
          {index === 0 && (
            <div className="w-full md:px-32 mx-auto px-6 py-10">
              <h2 className="text-2xl font-semibold text-gray-900">
                Your journey in 3 steps
              </h2>
              <p className="text-sm text-gray-500 mb-8">
                Swipe-ready layout with visuals. Dots below indicate progress.
              </p>

              <div className="relative flex items-center border w-full border-gray-200 rounded-xl px-4 py-5 md:px-10">
                <div className="flex flex-col md:flex-row bg-[#fffdfc] rounded-3xl border border-gray-200 p-6 mx-auto max-w-4xl w-full">
                  <div className="relative md:w-1/2 w-full pr-0 md:pr-6 mb-6 md:mb-0">
                    <img
                      src={jImage}
                      alt="Concept"
                      className="w-full h-64 md:h-full rounded-2xl object-cover"
                    />
                    <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                      <span className="px-3 py-1 text-xs rounded-full bg-[#a4969a] text-black shadow-md">
                        2–3 concept boards
                      </span>
                      <span className="px-3 py-1 text-xs rounded-full bg-[#a4969a] text-black shadow-md">
                        72h turnaround
                      </span>
                      <span className="px-3 py-1 text-xs rounded-full bg-[#a4969a] text-black shadow-md">
                        Style + Colorways
                      </span>
                    </div>
                  </div>

                  <div className="md:w-1/2 w-full flex flex-col">
                    <span className="flex items-center text-sm font-medium bg-[#f5c7d1] text-gray-700 mb-2 py-1 px-4 rounded-xl">
                      <StarsIcon className="w-4 h-4 me-2" />
                      Concept
                    </span>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Vibrant concept development
                    </h3>
                    <p className="text-sm text-[#a68f98] mb-4">
                      We translate your brief into mood boards, color palettes, and key material
                      samples so you can instantly feel the direction.
                    </p>

                    <div className="flex flex-col gap-3">
                      <button className="flex items-center gap-2 text-sm justify-start border border-gray-200 rounded-xl px-4 py-2">
                        <Palette className="w-4 h-4 text-gray-600" />
                        Palette & material swatches
                      </button>
                      <button className="flex items-center gap-2 text-sm justify-start border border-gray-200 rounded-xl px-4 py-2">
                        <Layers className="w-4 h-4 text-gray-600" />
                        2 design directions to choose
                      </button>
                      <button className="flex items-center gap-2 text-sm justify-start border border-gray-200 rounded-xl px-4 py-2">
                        <ImageIcon className="w-4 h-4 text-gray-600" />
                        Lifestyle references & styling cues
                      </button>
                    </div>

                    <div className="flex flex-col md:flex-row gap-3 mt-6">
                      <button className="flex-1 bg-[#f5c7d1] border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium">
                        Sample concept pack
                      </button>
                      <button className="flex-1 bg-[#ff80a0] text-gray-900 rounded-xl px-4 py-3 text-sm font-medium">
                        Approve & Proceed to Scheduling
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dots */}
              <div className="flex justify-center mt-8">
                <span className="w-3 h-3 bg-pink-400 rounded-full mx-1"></span>
                <span className="w-3 h-3 bg-gray-200 rounded-full mx-1"></span>
                <span className="w-3 h-3 bg-gray-200 rounded-full mx-1"></span>
              </div>
            </div>
          )}

          {/* Slide 2 */}
          {index === 1 && (
            <div className="max-w-6xl mx-auto p-4 min-h-[650px] flex flex-col justify-between">
              <div className="rounded-2xl overflow-hidden border border-gray-200 bg-white flex flex-col justify-between h-full">
                {/* Top bar */}
                <div className="bg-[#f5c7d1] px-4 py-2 flex items-center justify-between">
                  <div className="text-sm font-medium text-gray-600">
                    Step 2 · Concept & Design
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="text-xs font-medium text-gray-700 hover:underline">
                      Save & Exit
                    </button>
                    <button className="px-3 py-2 rounded-lg bg-[#ff80a0] text-black text-xs font-semibold shadow-sm">
                      Book Consultation
                    </button>
                  </div>
                </div>

                <div className="p-4 md:px-4 md:py-4 grid grid-cols-1 md:grid-cols-[2fr_0.9fr] gap-2 flex-grow">
                  {/* Left */}
                  <div className="md:col-span-1 pr-2">
                    <div className="rounded-xl border border-gray-100 overflow-hidden bg-white h-full">
                      <img
                        src={conceptImg}
                        alt="Moodboard"
                        className="w-full h-40 sm:h-48 md:h-52 object-cover"
                        draggable={false}
                      />
                      <div className="p-4 flex flex-col justify-between h-[calc(100%-13rem)]">
                        <div>
                          <span className="inline-flex items-center gap-1.5 text-xs bg-[#f5c7d1] text-[#8b6b73] px-2 py-1 rounded-full">
                            <FileText className="w-3.5 h-3.5" />
                            Concept
                          </span>
                          <h3 className="mt-3 text-sm font-semibold text-gray-900">
                            Moodboards, layouts, and estimates
                          </h3>
                          <p className="mt-1 text-xs text-gray-500">
                            Review 2–3 concepts with space planning and an updated estimate.
                          </p>
                        </div>

                        <div className="mt-3 space-y-2">
                          <button className="w-full flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2 text-left text-xs bg-[#fffdfc] hover:shadow">
                            <FileText className="w-4 h-4 text-gray-600" />
                            <span>View concept deck (PDF)</span>
                          </button>
                          <button className="w-full flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2 text-left text-xs bg-[#fffdfc] hover:shadow">
                            <Grid className="w-4 h-4 text-gray-600" />
                            <span>Floor plan & zoning</span>
                          </button>
                          <button className="w-full flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2 text-left text-xs bg-[#fffdfc] hover:shadow">
                            <FileArchive className="w-4 h-4 text-gray-600" />
                            <span>Updated estimate</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right */}
                  <aside className="rounded-xl border border-gray-100 bg-white p-4 flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">
                        Quick preferences
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div className="rounded-lg border border-gray-100 p-2 text-xs bg-[#fffdfc] text-gray-700">
                          <div className="text-[10px] text-gray-500">Primary style</div>
                          <div className="mt-1 text-xs font-medium text-gray-800">
                            Modern • Contemporary • Minimal
                          </div>
                        </div>
                        <div className="rounded-lg border border-gray-100 p-2 text-xs bg-[#fffdfc] text-gray-700">
                          <div className="text-[10px] text-gray-500">Color vibe</div>
                          <div className="mt-1 text-xs font-medium text-gray-800">
                            Warm • Neutral • Bold
                          </div>
                        </div>
                        <div className="rounded-lg border border-gray-100 p-2 text-xs bg-[#fffdfc] text-gray-700">
                          <div className="text-[10px] text-gray-500">Material focus</div>
                          <div className="mt-1 text-xs font-medium text-gray-800">
                            Wood • Stone • Glass
                          </div>
                        </div>
                        <div className="rounded-lg border border-gray-100 p-2 text-xs bg-[#fffdfc] text-gray-700">
                          <div className="text-[10px] text-gray-500">Timeline</div>
                          <div className="mt-1 text-xs font-medium text-gray-800">
                            6–8 • 8–12 • 12+ weeks
                          </div>
                        </div>
                      </div>

                      <textarea
                        placeholder="Notes for designer (optional)"
                        className="font-semibold mt-2 w-full min-h-[70px] rounded-lg border border-gray-100 bg-[#fffdfc] px-2 py-1 text-xs resize-vertical focus:ring-1 focus:ring-pink-200 outline-none"
                      />
                    </div>

                    <div className="mt-4 flex gap-2">
                      <button className="flex-1 border border-gray-200 bg-[#f5c7d1] rounded-xl px-3 py-2 text-xs text-gray-700 flex items-center justify-center gap-1">
                        <ChevronLeft className="w-3.5 h-3.5" />
                        Back to Step 1
                      </button>
                      <button className="flex-1 bg-[#ff80a0] text-gray-900 rounded-xl px-3 py-2 text-xs font-medium flex items-center justify-center gap-1">
                        Approve & Continue
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </aside>
                </div>

                {/* Bottom bar */}
                <div className="border-t border-gray-100 px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button className="px-3 py-1.5 bg-[#f5c7d1] border border-gray-200 rounded-lg text-xs text-gray-700">
                      Download Brochure
                    </button>
                    <button className="px-3 py-1.5 bg-[#ff80a0] text-gray-900 rounded-lg text-xs">
                      Proceed to Selections
                    </button>
                  </div>
                </div>
              </div>

                 {/* Dots */}
              <div className="flex justify-center mt-8">
                <span className="w-3 h-3  bg-gray-200 rounded-full mx-1"></span>
                <span className="w-3 h-3  bg-pink-400 rounded-full mx-1"></span>
                <span className="w-3 h-3  bg-gray-200 rounded-full mx-1"></span>
              </div>
        
            </div>
          )}

          {/* Slide 3: Step3Schedule */}
{index === 2 && (
  <div className="max-w-6xl mx-auto p-4 min-h-[88px] flex flex-col justify-between">
    <div className="  rounded-2xl overflow-hidden border border-gray-200 bg-white flex flex-col justify-between h-full">
      {/* Top bar */}
      <div className="bg-[#f5c7d1] px-5 py-2.5 flex items-center justify-between">
        <div className="text-base font-medium text-gray-800">
          Step 3 · Schedule & Confirm
        </div>

        <div className="flex items-center gap-3">
          <button className="text-sm text-gray-700 hover:underline">
            Save & Exit
          </button>
          <button className="px-3 py-1.5 rounded-lg bg-[#ff80a0] text-gray-800 text-xs font-semibold shadow-sm">
            Need Help?
          </button>
        </div>
      </div>

    <div className="md:p-3 w-full flex flex-col md:flex-row  gap-2.5 h-[588px]">
  {/* Left Section */}
  <div className="md:p-3  flex flex-col md:flex-row w-full  px-6 md:w-[70%]  gap-2.5 flex-1">
    <div className="rounded-xl border border-gray-100 overflow-hidden bg-white h-full flex flex-col">
      <img
        src={scheduleImg}
        alt="Appointment"
        className="w-full h-40 sm:h-48 md:h-52 object-cover"
      />

      <div className="p-3 flex flex-col justify-between flex-1">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] bg-[#f5c7d1] text-[#8b6b73] px-2 py-0.5 rounded-full">
            <Calendar className="w-3 h-3" />
            Scheduling
          </span>

          <h3 className="mt-2 text-sm font-semibold text-gray-900">
            Review your appointment
          </h3>
          <p className="mt-1 text-xs text-[#9a7f8a]">
            We held your slot. Please verify details, add attendees, and choose how you’d like reminders.
          </p>
        </div>

        {/* Details Grid */}
        <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div className="flex items-center gap-1.5 border border-gray-200 rounded-xl px-2.5 py-2 text-xs bg-[#fffdfc]">
            <Calendar className="w-3.5 h-3.5 text-gray-800" />
            <span>Tue, 12 Dec</span>
          </div>
          <div className="flex items-center gap-1.5 border border-gray-200 rounded-xl px-2.5 py-2 text-xs bg-[#fffdfc]">
            <Clock className="w-3.5 h-3.5 text-gray-600" />
            <span>15:30 · 45 min</span>
          </div>
          <div className="flex items-center gap-1.5 border border-gray-200 rounded-xl px-2.5 py-2 text-xs bg-[#fffdfc]">
            <Video className="w-3.5 h-3.5 text-gray-600" />
            <span>Zoom link on confirmation</span>
          </div>
          <div className="flex items-center gap-1.5 border border-gray-200 rounded-xl px-2.5 py-2 text-xs bg-[#fffdfc]">
            <MapPin className="w-3.5 h-3.5 text-gray-600" />
            <span>Time zone: PST</span>
          </div>

          {/* Invite Guests */}
          <div className="mt-2 col-span-2 flex flex-col sm:flex-row items-center gap-2.5">
            <div className="flex items-center gap-2 border border-gray-100 bg-[#fffdfc] rounded-xl px-3 py-2">
              <span className="px-2 py-0.5 text-xs font-medium text-gray-700 bg-[#f5c7d1] rounded-2xl border border-gray-200">
                Invite guests
              </span>
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addEmail();
                  }
                }}
                placeholder="Type email addresses..."
                className="px-3 py-1 text-xs text-[#312a2d] bg-[#fffdfc] rounded-lg border border-gray-200 focus:ring-1 focus:ring-pink-200 outline-none"
              />
              <button
                onClick={addEmail}
                className="px-2 py-1 bg-[#f5c7d1] border border-gray-200 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50"
              >
                + Add
              </button>
            </div>

            <div className="flex flex-wrap gap-1 mt-1">
              {attendees.map((a) => (
                <span
                  key={a}
                  className="flex items-center gap-1 px-2 py-0.5 bg-pink-50 text-pink-700 rounded-full text-xs"
                >
                  <span className="truncate max-w-xs">{a}</span>
                  <button
                    onClick={() => removeEmail(a)}
                    className="p-0.5 rounded-full hover:bg-pink-100"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Reminder Buttons */}
          <div className="mt-2 col-span-2 flex gap-1.5">
            <button
              onClick={() => toggleReminder("email")}
              className={`flex items-center gap-1 text-xs px-2 py-1.5 rounded-xl border ${
                reminders.email
                  ? "bg-pink-50 border-pink-100 text-gray-800"
                  : "bg-white border-gray-200 text-gray-600"
              }`}
            >
              <Mail className="w-3 h-3" /> Email reminder: 24h
            </button>
            <button
              onClick={() => toggleReminder("sms")}
              className={`flex items-center gap-1 text-xs px-2 py-1.5 rounded-xl border ${
                reminders.sms
                  ? "bg-pink-50 border-pink-100 text-gray-800"
                  : "bg-white border-gray-200 text-gray-600"
              }`}
            >
              <Smartphone className="w-3 h-3" /> SMS reminder: 1h
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>

        {/* Right column */}
        <aside className="   md:w-[30%] rounded-xl border border-gray-100 bg-white p-3 flex flex-col justify-between">
          <div >
            <h4 className="  w-full text-sm font-semibold text-gray-900 mb-3 ">
              Your details
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input type="text" placeholder="Full name" className="border border-gray-200 rounded-lg px-3 py-2 text-xs bg-[#fffdfc] focus:ring-1 focus:ring-pink-200 outline-none" />
              <input type="email" placeholder="Email address" className="border border-gray-200 rounded-lg px-3 py-2 text-xs bg-[#fffdfc] focus:ring-1 focus:ring-pink-200 outline-none" />
              <input type="tel" placeholder="Phone" className="border border-gray-200 rounded-lg px-3 py-2 text-xs bg-[#fffdfc] focus:ring-1 focus:ring-pink-200 outline-none" />
              <input type="text" placeholder="Project type" className="border border-gray-200 rounded-lg px-3 py-2 text-xs bg-[#fffdfc] focus:ring-1 focus:ring-pink-200 outline-none" />
            </div>

            <textarea placeholder="Notes for the team" className="mt-2.5 w-full min-h-[70px] border border-gray-200 rounded-lg px-3 py-2 text-xs bg-[#fffdfc] focus:ring-1 focus:ring-pink-200 outline-none"></textarea>

            <div className="mt-4">
              <h5 className="text-xs font-semibold text-gray-900 mb-1.5">
                Confirmation
              </h5>
              <div className="flex flex-col gap-1 text-xs text-gray-900">
                <span className="flex gap-1">
                  <img src={icon1} alt="Shield" className="w-4 h-4" /> No payment required
                </span>
                <span className="flex gap-1">
                  <img src={icon2} alt="Shield" className="w-4 h-4" /> Referral credit auto-applied
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-700 flex items-center justify-center gap-1.5">
              <ChevronLeft className="w-3.5 h-3.5" /> Back
            </button>

            <button className="flex-1 bg-[#ff80a0] text-gray-900 rounded-xl px-3 py-2 text-xs font-medium flex items-center justify-center gap-1.5">
              Confirm
            </button>
          </div>
        </aside>
      </div>

      {/* Bottom nav */}
      <div className="border-t border-gray-100 px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          
        </div>

        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 bg-[#f5c7d1] border border-gray-200 rounded-lg text-xs text-gray-700">
            Download Details
          </button>
          <button className="px-3 py-1.5 bg-[#ff80a0] text-gray-900 rounded-lg text-xs">
            Proceed
          </button>
        </div>
      </div>
    </div>
     {/* Dots */}
              <div className="flex justify-center mt-8">
                <span className="w-3 h-3 bg-gray-200 rounded-full mx-1"></span>
                <span className="w-3 h-3 bg-gray-200 rounded-full mx-1"></span>
                <span className="w-3 h-3 bg-pink-400 rounded-full mx-1"></span>
              </div>
            </div>
)}


          {/* Desktop arrows - consistent centered positioning */}
          {index === current && (
            <>
              <button
                onClick={prevSlide}
                className="hidden md:flex items-center justify-center absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-[#f5c7d1] rounded-xl py-3 px-5 shadow-sm"
              >
                <ChevronLeft className={`w-5 h-5 ${arrowColor}`} />
              </button>
              <button
                onClick={nextSlide}
                className="hidden md:flex items-center justify-center absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-[#f5c7d1] rounded-xl py-3 px-5 shadow-sm"
              >
                <ChevronRight className={`w-5 h-5 ${arrowColor}`} />
              </button>
            </>
          )}

          {/* Mobile arrows - fixed bottom spacing to avoid overlap */}
          {index === current && (
            <div className="md:hidden absolute left-0 right-0 bottom-6 z-20 px-6 flex justify-between">
              <button
                onClick={prevSlide}
                className="bg-[#f5c7d1] rounded-xl py-3 px-4 shadow-sm"
              >
                <ChevronLeft className={`w-4 h-4 ${arrowColor}`} />
              </button>
              <button
                onClick={nextSlide}
                className="bg-[#f5c7d1] rounded-xl py-3 px-4 shadow-sm"
              >
                <ChevronRight className={`w-4 h-4 ${arrowColor}`} />
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
