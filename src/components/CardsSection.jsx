import React from 'react';

function CardsSection() {
  return (
    <div className="bg-white w-full px-6 py-12">
      {/* Top row: heading + button */}
      <div className=" mr-30 flex items-start justify-between mb-8">
        <div className=' pl-17'>
          <h2 className=" text-3xl font-bold text-black">Signature Offerings</h2>
          <p className="text-[#9a7f8a] ">Modular interiors to full-home transformations</p>
        </div>
        <button className=" ml-20 px-5 py-2   bg-[#fff0f3] text-black rounded-lg hover:bg-gray-800 transition">
          View All
        </button>
      </div>

      {/* Cards row */}
      <div className=" flex flex-wrap gap-8 pl-17 pr-30">
        {/* Card 1 */}
        <div className=" flex-1 min-w-[300px] bg-white shadow-md rounded-2xl hover:scale-105 hover:shadow-2xl transition-transform overflow-hidden hover:shadow-lg transition">
          <img
            src="/src/assets/img/Modular_Kitchens.svg"
            alt="Card 1"
            className="w-full h-70 object-cover"
          />
          <div className="p-4 ">
            <h3 className="text-lg font-semibold text-gray-800">Modular Kitchens</h3>
            <p className="text-[#9a7f8a]  text-sm mt-2">
              Premium hardware, smart layouts, and durable
              finishes.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="flex-1 min-w-[300px] hover:scale-105 hover:shadow-2xl transition-transform bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition">
          <img
            src="/src/assets/Img/Living Rooms.svg"
            alt="Card 2"
            className="w-full h-70 object-cover"
          />
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-800">Living Rooms</h3>
            <p className="text-[#9a7f8a]  text-sm mt-2">
              Elegant spaces for entertaining and everyday comfort
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="flex-1 min-w-[300px] hover:scale-105 hover:shadow-2xl transition-transform bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition">
          <img
            src="/src/assets/Img/Bedrooms.svg"
            alt="Card 3"
            className="w-full h-70 object-cover"
          />
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-800">Turnkey Solutions</h3>
            <p className="text-[#9a7f8a] text-sm mt-2">
              calming palettes withv hotel-like comforts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardsSection;
