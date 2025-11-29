import { MapPin } from "lucide-react";
import React, { useState } from "react";
import { FaCaretDown } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { Link, NavLink } from "react-router-dom";
import {  SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";
import { CgClose } from "react-icons/cg";

export const Navbar = ({location, getLocation, openDropdown, setOpenDropDown}) => {
   
    const handleDropdown = () => {
      setOpenDropDown(!openDropdown);
    };
  return (
    <div className="bg-white py-3 shadow-2xl px-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo can be added here */}
        <div className=" flex gap-7 items-center">
          <Link to={"/"}>
            <h1 className="font-bold text-3xl">
              <span className="text-red-600">K</span>yastha
            </h1>
          </Link>
          <div className="flex gap-1 cursor-pointer text-gray-700 items-center">
            <MapPin className="text-blue-900" />
            <span className="font-semibold">
              {location ? <div className="-space-y-2">
                <p>{location.country}</p>
                <p>{location.state}</p>
              </div> : "Add Address"}
            </span>
            <FaCaretDown onClick={handleDropdown} />
          </div>
          {openDropdown ? (
  <div className="w-[250px] h-max shadow-2xl z-50 bg-white fixed top-16 left-60 border-2 p-5 border-gray-100 rounded-md">
    
    {/* Header section: title + close button */}
    <div className="flex justify-between items-center mb-4">
      <h1 className="font-semibold text-sm">Change Location</h1>
      <span onClick={handleDropdown} className="cursor-pointer">
        <CgClose />
      </span>
    </div>

    {/* Location Button */}
    <button
      onClick={getLocation}
      className="bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer hover:bg-red-400 text-sm w-full"
    >
      Use Current Location
    </button>
  </div>
) : null}

        </div>
        {/* menu section */}
        <nav className='flex gap-7 items-center'>
          <ul className="flex gap-7 items-center text-blue-900 font-semibold">
           <li>
  <NavLink
    to="/"
    className={({ isActive }) =>
      `${isActive ? "border-b-4 transition-all border-red-400" : "text-black"} cursor-pointer`
    }
  >
    Home
  </NavLink>
</li>

            <li><NavLink to='/product' className={({ isActive }) =>
      `${isActive ? "border-b-4 transition-all border-red-400" : "text-black"} cursor-pointer`
    }>Product</NavLink></li>
            <li><NavLink to ='/about' className={({ isActive }) =>
      `${isActive ? "border-b-4 transition-all border-red-400" : "text-black"} cursor-pointer`
    }>About</NavLink></li>
            <li><NavLink to = '/contact' className={({ isActive }) =>
      `${isActive ? "border-b-4 transition-all border-red-400" : "text-black"} cursor-pointer`
    }>Contact</NavLink></li>
          </ul>
          <Link to="/cart" className="relative"> 
          <IoCartOutline className="h-7 w-7" />
          <span className=" bg-red-500 px-2 rounded-full absolute -top-3 -right-3 text-white">0</span></Link> 
          <div>
             <SignedOut>
        <SignInButton className='bg-blue-600 text-white px-3 py-1 rounded-md cursor-pointer'  />
      </SignedOut>
      <SignedIn>
        <UserButton />
      </SignedIn>

          </div>
        </nav>
      </div>
    </div>
  );
};
