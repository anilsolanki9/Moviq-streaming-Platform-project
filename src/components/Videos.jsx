import React from 'react';
import heroImage from '../assets/images/boy.jpeg';
import Section1 from './Section1';
import Section2 from './Section2';

const Videos = () => {
  return (
    <main className="w-full min-h-screen pt-24 pb-8 px-4 flex flex-col gap-5">
      <div
        style={{ backgroundImage: `url(${heroImage})` }}
        className="w-full h-110 bg-[#111111] rounded-xl bg-cover bg-center p-6 text-white flex flex-col justify-between border border-white/5"
      >
        <div className="px-3 py-1 w-fit rounded-3xl flex justify-between items-center border border-white/50 backdrop-blur-md bg-white/10 ">
          🔥 Now Trending
        </div>
        <div>
          <div className="flex gap-2">
            <p className="px-4 py-1 w-fit rounded-3xl flex justify-between items-center border border-white/50 backdrop-blur-md bg-white/10 ">
              Drama
            </p>
            <p className="px-4 py-1 w-fit rounded-3xl flex justify-between items-center border border-white/50 backdrop-blur-md bg-white/10">
              Fantasy
            </p>
          </div>
          <h1 className="text-2xl md:text-5xl font-bold md:w-120 leading-6 md:leading-11 mt-4 mb-3 text-shadow-md shadow-black">
            Dimensional Kids on an Adventure
          </h1>
          <p className="md:w-120 text-sm text-gray-200 pb-8 leading-4">
            When two curious kids stumble into a hidden portal, they travel across magical dimensions while trying to
            find their way home...
          </p>
          <div className="flex gap-4">
            <button className="px-2 md:px-6 md:py-2 rounded-lg md:rounded-xl bg-gray-300 text-gray-700 hover:scale-105 active:scale-95 cursor-pointer transition-all duration-200">
              <i className="ri-play-large-fill"></i> Watch
            </button>
            <button className="px-6 py-2 rounded-xl text-gray-300 backdrop-blur-md bg-white/10 border border-white/15 active:scale-95 cursor-pointer transition-all duration-200">
              <i className="ri-download-2-line"></i> Download
            </button>
            <button className="px-4 py-2 rounded-xl text-gray-300 backdrop-blur-md bg-white/10 border border-white/15 active:scale-95 cursor-pointer transition-all duration-200">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-ellipsis w-4 h-4 md:w-5 md:h-5"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="1"></circle>
                <circle cx="19" cy="12" r="1"></circle>
                <circle cx="5" cy="12" r="1"></circle>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <Section1 />

      <Section2 />
    </main>
  );
};

export default Videos;
