import React from 'react';
import logoIcon from '../assets/images/favicon.png';

const Aside = () => {
  return (
    <aside className="w-55  flex-col justify-between p-4 backdrop-blur-2xl bg-[#75757d24] fixed left-0 h-screen border border-l-0 border-white/5 inset z-55 hidden md:flex">
      <div className="w-full">
        <div className="flex flex-col gap-3">
          <div className="w-full flex justify-between items-center">
            <div className="flex items-center gap-3">
              <img className="w-6" src={logoIcon} alt="" />
              <span className="text-white font-bold text-2xl">Movieq</span>
            </div>
            <i className="ri-menu-fold-3-line text-gray-400 text-xl cursor-pointer hover:text-gray-300 transition-all duration-200"></i>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex text-md text-gray-400 gap-4 cursor-pointer hover:text-gray-300 transition-all duration-200">
              <i className="ri-home-9-fill"></i>
              <div className="right">Home</div>
            </div>
            <div className="flex text-md text-gray-400 gap-4 cursor-pointer hover:text-gray-300 transition-all duration-200">
              <i className="ri-compass-3-line"></i>
              <div className="right">Explore</div>
            </div>
            <div className="flex text-md text-gray-400 gap-4 cursor-pointer hover:text-gray-300 transition-all duration-200">
              <i className="ri-stack-line"></i>
              <div className="right">Genres</div>
            </div>
            <div className="flex text-md text-gray-400 gap-4 cursor-pointer hover:text-gray-300 transition-all duration-200">
              <i className="ri-bookmark-line"></i>
              <div className="right">Favourites</div>
            </div>
          </div>
        </div>
        <div className="h-0.5 my-5 bg-gray-500 rounded-[50%]"></div>
        <div className="flex flex-col gap-3">
          <div className="flex text-md text-gray-400 gap-3 cursor-pointer hover:text-gray-300 transition-all duration-200">
            <i className="ri-play-large-line text-lg"></i>
            <div className="right">Continue Watching</div>
          </div>
          <div className="flex text-md text-gray-400 gap-4 cursor-pointer hover:text-gray-300 transition-all duration-200">
            <i className="ri-time-line"></i>
            <div className="right">Recently Added</div>
          </div>
          <div className="flex text-md text-gray-400 gap-4 cursor-pointer hover:text-gray-300 transition-all duration-200">
            <i className="ri-folder-open-line"></i>
            <div className="right">My Collections</div>
          </div>
          <div className="flex text-md text-gray-400 gap-4 cursor-pointer hover:text-gray-300 transition-all duration-200">
            <i className="ri-download-2-line"></i>
            <div className="right">Downloads</div>
          </div>
        </div>
        <div className="h-0.5 my-5 bg-gray-500 rounded-[50%]"></div>
        <div className="flex flex-col gap-3">
          <div className="flex text-xl text-gray-300 gap-3 cursor-pointer hover:text-gray-200 transition-all duration-200">
            <i className="ri-settings-4-line"></i>
            <div className="right">Settings</div>
          </div>
        </div>
      </div>
      <div className="bottom">
        <div className="flex text-xl text-gray-300 gap-3 cursor-pointer hover:text-gray-200 transition-all duration-200">
          <i className="ri-logout-box-r-line"></i>
          <div className="right">Logout</div>
        </div>
      </div>
    </aside>
  );
};

export default Aside;
