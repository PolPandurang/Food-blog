import React from 'react'
import { useLoaderData } from "react-router-dom";
import { FaClock, FaHeart } from "react-icons/fa";

const Items = () => {

  const recipes = useLoaderData();
  return (
    <div>
    {recipes.map((item, index) => (
  <div key={index} className="name">
     <div className=" w-72 bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">

      {/* Image */}
      <img
        src="https://images.unsplash.com/photo-1589302168068-964664d93dc0"
        alt="Noodles"
        className="w-full h-44 object-cover"
      />

      {/* Content */}
      <div className="p-4">
        {/* Name */}
        <h3 className="text-lg font-bold text-gray-800 mb-2">
          {item.title}
        </h3>

        {/* Time + Like */}
        <div className="flex items-center justify-between">
          
          <div className="flex items-center gap-2 text-gray-600">
            <FaClock className="text-green-500 text-sm" />
            <span className="text-sm">{item.time}</span>
          </div>

          {/* Like Button */}
          <button className="text-red-500 hover:scale-110 transition">
            <FaHeart />
          </button>
        </div>
      </div>
    </div>
  </div>
))}

    </div>
  )
}

export default Items
