import React from 'react';
import profileImg from '../assets/images/profile-image.jpeg';

const Nav = () => {
  return (
    <nav className="fixed top-0 right-0 left-0 md:left-55 z-40 flex justify-between items-center border-b border-white/5 px-4 md:px-8 py-3 md:py-4 backdrop-blur-md bg-[#0000001d]">
      <div className="flex flex-1 items-center relative">
        <div className="text-gray-300 pr-3 rounded-lg text-4xl md:hidden">
          <i className="ri-menu-line"></i>
        </div>
        <div className="relative w-[60%]">
          <i className="ri-search-line absolute z-40 left-5 top-3 text-xl text-gray-400"></i>
          <input
            type="text"
            placeholder="Search for films, directors, or actors..."
            className="w-full max-w-150 text-gray-200 placeholder-gray-400 px-6 py-3 text-md rounded-xl border-2 backdrop-blur-lg bg-black/30 border-gray-600 focus:border-gray-400 transition-all duration-200 outline-none pl-14"
          />
        </div>
      </div>

      <div className="right flex items-center gap-4">
        <div className="bg-gray-500 w-9 h-9 flex justify-center items-center rounded-full relative transition-all duration-200 ease hover:ring-2 ring-gray-300 cursor-pointer">
          <i className="ri-notification-2-line text-gray-300 text-lg"></i>
          <div className="dot bg-red-400 h-1.5 w-1.5 rounded-full absolute top-2 right-3 border border-gray-500"></div>
        </div>
        <div className="relative cursor-pointer">
          <img
            src={profileImg}
            alt=""
            className="w-10 rounded-full  transition-all duration-200 ease hover:ring-2 ring-gray-300"
          />
          <i className="ri-vip-crown-2-fill absolute top-0 -right-1 leading-1.5 text-[8px] text-white bg-amber-400 rounded-full p-1"></i>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
