import React from 'react'
import { Link, NavLink } from 'react-router-dom';
import "./Navbar.css"



const Navbar = () => {
  return (
    <nav className='fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-lg border-b border-white/10'>
      <div className='max-w-7xl mx-auto flex items-center justify-between px-6 py-5'>
        <div>
          <h1 className='text-2xl font-bold text-yellow-400'>UKGIN</h1>
          <p className='text-xs text-gray-300'>UNITED KINGDOM OF GREAT IGBO NATION</p>
        </div>

        <div className='hidden md:flex gap-6 text-sm'>
          <NavLink to='/' className='{({isActive}) => isActive? "nav-link active" : "nav-link"} hover:text-yellow-400 transition'>Home</NavLink>
          <NavLink to='/about' className='hover:text-yellow-400 transition'>About</NavLink>
          <NavLink to='/membership' className='hover:text-yellow-400 transition'>Membership</NavLink>
          <NavLink to='/events' className='hover:text-yellow-400 transition'>Events</NavLink>
          <NavLink to='/gallery' className='hover:text-yellow-400 transition'>Gallery</NavLink>
          <NavLink to='/donation' className='hover:text-yellow-400 transition'>Donation</NavLink>
          <NavLink to='/constitution' className='hover:text-yellow-400 transition'>Constitution</NavLink>
          <NavLink to='/contact' className='hover:text-yellow-400 transition'>Contact</NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;