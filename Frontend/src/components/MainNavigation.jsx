import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'

const MainNavigation = () => {
  return (
    <div>
      <Navbar></Navbar>
      <Outlet/>
    </div>
  )
}

export default MainNavigation

