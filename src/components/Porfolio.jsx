import { ArrowUpRight } from "lucide-react";
import Project_1 from "../assets/Img/Project 1.svg";
import Project_2 from "../assets/Img/Project 2.svg";
import Project_3 from "../assets/Img/Project 3.svg";
import Project_4 from "../assets/Img/Project 4.svg";

export default function Portfolio() {
  const projects = [
    {
      title: "Skyline Residence",
      image:
        Project_1,
    },
    {
      title: "Marina Bay Home",
      image:
        Project_2,
    },
    {
      title: "Juhu Penthouse",
      image:
        Project_3,
    },
    {
      title: "Bandra Heights",
      image:
        Project_4,
    },
  ];

  return (
    <section className="bg-[#fff0f3] mt-20 py-16">
      {/* 🔑 Full-width container */}
      <div className="w-full px-28">
        {/* Heading + Button */}
        <div className="flex items-start mb-10">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Portfolio</h2>
            <p className="text-gray-600 font-semibold">
              A selection of recent homes we transformed
            </p>
          </div>
          <button className="ml-auto font-semibold bg-white text-gray-800 px-5 py-2 rounded-lg shadow-sm hover:shadow-md transition">
            View all projects
          </button>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition cursor-pointer w-full hover:scale-105 hover:shadow-2xl transition-transform"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-60 object-cover"
              />
              <div className="flex items-center justify-between px-4 py-3">
                <h3 className="text-gray-900 font-medium">{project.title}</h3>
                <ArrowUpRight size={18} className="text-gray-700" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
