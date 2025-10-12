import React from 'react';

function CardsSection() {
  return (
    <div className="bg-white w-full px-6 py-12">
      {/* Top row: heading + button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 max-w-8xl mx-29">
        {/* Title + subtitle */}
        <div className="  w-full sm:w-auto text-center sm:text-left">
          <h2 className="  text-3xl font-bold text-black">Signature Offerings</h2>
          <p className="text-[#9a7f8a]">Modular interiors to full-home transformations</p>
        </div>

        {/* Button */}
        <div className="mt-4 sm:mt-0 w-full sm:w-auto flex justify-center sm:justify-end">
          <button className="px-5 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition">
            View All
          </button>
        </div>
      </div>

      {/* Cards row (unchanged) */}
      <div className="flex flex-wrap gap-8 pl-0 sm:pl-17 sm:pr-30 justify-start">
        {/* Card 1 */}
        <div className="flex-1 min-w-[300px] bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition">
          <img
            src="/src/assets/Img/Modular_Kitchens.svg"
            alt="Card 1"
            className="w-full h-70 object-cover"
          />
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-800">Modular Kitchens</h3>
            <p className="text-[#9a7f8a] text-sm mt-2">
              Premium hardware, smart layouts, and durable finishes.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="flex-1 min-w-[300px] bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition">
          <img
            src="/src/assets/Img/Living Rooms.svg"
            alt="Card 2"
            className="w-full h-70 object-cover"
          />
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-800">Living Rooms</h3>
            <p className="text-[#9a7f8a] text-sm mt-2">
              Elegant spaces for entertaining and everyday comfort.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="flex-1 min-w-[300px] bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition">
          <img
            src="/src/assets/Img/Bedrooms.svg"
            alt="Card 3"
            className="w-full h-70 object-cover"
          />
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-800">Turnkey Solutions</h3>
            <p className="text-[#9a7f8a] text-sm mt-2">
              Calming palettes with hotel-like comforts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardsSection;
