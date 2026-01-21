import { Children, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home'
import MainNavigation from './components/MainNavigation'
import Axios from 'axios'

const getAllRecipes = async () => {
  try {
    const res = await Axios.get("http://localhost:3000/recipe");
    console.log(res.data);
    return res.data;
  } catch (error) {
    console.error("Error getting all recipes:", error);
  }
};

const router = createBrowserRouter(
  [{path:"/",element:<MainNavigation/>,children:[
     {path:"/",element:<Home/>,loader:getAllRecipes},
  ]}
  ])

function App() {
 

  return(
    <>
    <RouterProvider router={router} />
    </>
  ) 
}

export default App
