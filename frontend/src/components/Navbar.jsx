import React from 'react'
import { Link } from 'react-router-dom'
import { Building2 } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className=" inset-0 fixed top-0 left-0 right-0 z-50 h-[58px] sm:h-[60px] md:h-13 bg-linear-to-b from-[#43C786] to-[#0A2540] backdrop-blur-[5.9px]">
        <div className="relative h-full max-w-[412px] sm:max-w-[640px] md:max-w-[768px] lg:max-w-[960px] mx-auto px-4 sm:px-6 md:px-8 lg:px-13 flex items-center justify-between">
        <div className="container mx-auto flex justify-between items-center">
            <Link to="/" className="text-white text-2xl font-bold shrink-0">
             <img className="w-auto h-[80px] sm:h-[85px] md:h-[90px] " src="https://zeerostock-assets.s3.ap-south-1.amazonaws.com/Assets/Zeerostock%20Logo-1.svg" alt="logo"  />
            </Link>
        </div>
        <ul className="flex space-x-4 font-semibold text-[12px] md:text-[14px] ">
            <li><Link to="/inventory" className="flex items-center gap-2 text-white hover:text-gray-300">
            <Building2 className="w-4 h-4" /> Inventory</Link></li>
        </ul>
        </div>
    </nav>
  )
}

export default Navbar