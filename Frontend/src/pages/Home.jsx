import React from 'react'
import Items from '../components/Items'


const Home = () => {
  return (
    <div>
     
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-10 rounded-2xl 
                bg-linear-to-r from-green-400 to-red-400 text-white">

  {/* Left Content */}
  <div className="flex-1">
    <h1 className="text-4xl md:text-5xl font-bold mb-4">
      Share Your Favorite Recipes 🥗
    </h1>

    <p className="text-lg leading-relaxed mb-6">
      Explore healthy and delicious vegetarian recipes made with fresh
      ingredients. Share your cooking ideas and inspire others to eat better!
    </p>

    <button
      className="px-6 py-3 bg-white text-red-500 font-semibold rounded-full
                 hover:bg-green-600 hover:text-white transition duration-300"
    >
      Share Recipe
    </button>
  </div>

  {/* Right Image */}
  <div className="flex-1 flex justify-center md:justify-end">
    <img
      src="https://images.unsplash.com/photo-1546069901-eacef0df6022"
      alt="Vegetarian Food"
      className="
        w-full max-w-sm 
        rounded-2xl 
        border-4 border-white/70
        shadow-2xl
        hover:scale-105
        transition-transform duration-300
      "
    />
  </div>
</div>

<div>
</div>
<Items/>
    </div>
  )
}

export default Home
