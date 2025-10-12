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
<div className="max-w-6xl mx-auto mt-16 px-6 text-center md:text-left md:mx-0 md:ml-24">
      <h2 className="text-2xl font-semibold  text-gray-800">The Modular Journey</h2>
      <p className="text-gray-500  mb-6">Track your project from concept to handover</p>

      <div className="  grid grid-cols-1  md:grid-cols-4 gap-6">
        {steps.map((step, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl border shadow-sm p-4 flex flex-col space-y-3"
          >
            <div className="flex items-center gap-2">
              {step.icon}
              <h3 className="text-lg font-medium">{step.title}</h3>
            </div>
             {/* Progress Bar */}
            <div className="h-1 w-full bg-gray-100 rounded-full">
              <div
                className="h-1 bg-[#f7dae0] rounded-full transition-all duration-700"
                style={{ width: `${step.progress}%` }}
              ></div>
            </div>
            <p className="text-sm font-semibold text-black">{step.description}</p>

           
          </div>
        ))}
      </div>
    </div>
  );
}
