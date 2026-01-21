
import React from 'react'
import { useState } from 'react';
import { Link } from "react-router-dom";
import Model from "../components/Model"

const Navbar = () => {
  
  const [isOpen,setisOpen]= useState(false);

  const setHandler=() =>{
    setisOpen(true);
  };


  return (
    <div>
       <nav className="w-full bg-green-600 text-white px-8 py-4 flex items-center justify-between shadow-md">
      
      {/* Left Side - Logo / Name */}
      <div className="text-2xl font-bold">
        <Link to="/">FoodBlog 🍲</Link>
      </div>

      {/* Right Side - Navigation Buttons */}
      <div className="flex gap-6 items-center">
        <Link
          to="/"
          className="hover:text-red-200 transition font-medium"
        >
          Home
        </Link>

        <Link
          to="/my-recipes"
          className="hover:text-red-200 transition font-medium"
        >
          My Recipe
        </Link>

        <Link
          to="/favorites"
          className="hover:text-red-200 transition font-medium"
        >
          Favorites
        </Link>

        <div
          onClick={setHandler}
          className="px-4 py-2 bg-red-500 rounded-full hover:bg-red-600 transition font-semibold"
        >
          Login
        </div>
        {(isOpen) && <Model onClose={ ()=> setisOpen(false)}/>}
      </div>
    </nav>
    </div>
  )
}

export default Navbar
