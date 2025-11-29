import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex items-center justify-center text-xl gap-10 mb-10'>

        <NavLink className={(e) => e.isActive ? "text-red-400" : ''} to='/' >Home</NavLink>

        <NavLink className={(e) => e.isActive ? "text-red-400" : ''} to='/recipes' >Recipes</NavLink>

        <NavLink className={(e) => e.isActive ? "text-red-400" : ''} to='/about' >About</NavLink>

        <NavLink className={(e) => e.isActive ? "text-red-400" : ''} to='/create-recipes' > Create Recipe  </NavLink>

        <NavLink className={(e) => e.isActive ? "text-red-400" : ''} to='/Fav' > Favourite  </NavLink>

    </div>
  )
}

export default Navbar