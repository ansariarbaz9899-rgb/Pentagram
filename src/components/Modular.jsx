import React from "react";
import { Lightbulb, Ruler, Hammer, Key } from "lucide-react";

export default function Modular() {
  const steps = [
    {
      title: "Concept",
      description: "Moodboards, inspirations, initial layout",
      icon: <Lightbulb className="w-5 h-5 text-gray-600" />,
      progress: 20,
    },
    {
      title: "Design",
      description: "3D renders, selections, budgets",
      icon: <Ruler className="w-5 h-5 text-gray-600" />,
      progress: 40,
    },
    {
      title: "Build",
      description: "Production, site work, QC",
      icon: <Hammer className="w-5 h-5 text-gray-600" />,
      progress: 75,
    },
    {
      title: "Handover",
      description: "Final checks, styling, warranties",
      icon: <Key className="w-5 h-5 text-gray-600" />,
      progress: 100,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto py-10 px-6  ">
      {/* Left-aligned heading section */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          The Modular Journey
        </h2>
        <p className="text-gray-500">
          Track your project from concept to handover
        </p>
      </div>

      {/* Cards Section */}
      <div className="flex flex-col md:flex-row justify-between items-stretch gap-6">
        {steps.map((step, index) => (
          <div
            key={index}
            className="flex-1 bg-white rounded-2xl border shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-2 mb-3">
              {step.icon}
              <h3 className="text-lg font-medium">{step.title}</h3>
            </div>

            {/* Progress Bar */}
            <div className="h-1 w-full bg-gray-100 rounded-full mb-3">
              <div
                className="h-1 bg-[#f7dae0] rounded-full transition-all duration-700"
                style={{ width: `${step.progress}%` }}
              ></div>
            </div>

            <p className="text-sm font-semibold text-black">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
