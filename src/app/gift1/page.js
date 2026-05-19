'use client';

import Link from "next/link";
import { useState } from "react";

export default function Gift1Page() {
  const [blown, setBlown] = useState(false);

  const handleBlow = () => {
    setBlown(true);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-[#BEE3F8] relative px-4">
      
      {/* Birthday message, appears after blowing */}
      {blown && (
        <h1 className="absolute top-8 text-2xl sm:text-4xl md:text-5xl text-white font-bold text-center opacity-0 animate-fadeInSlow drop-shadow-lg 
                       bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-red-400 to-yellow-300 px-2">
          Happy Birthday Rosey Love ❤️
        </h1>
      )}

      {/* Title */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl text-white font-bold text-center">
        Make a wish
      </h1>

      {/* Cake image */}
      <div className="relative w-48 sm:w-64 md:w-72 h-48 sm:h-64 md:h-72">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcNLhikA_kDLZToyhaj6_mSBcKAoIvQPwe-Q&s"
          alt="Birthday Cake"
          className="w-full h-full object-contain"
        />

        {/* Candle flames */}
        {!blown && (
          <div className="absolute top-10 sm:top-12 md:top-14 left-1/2 transform -translate-x-1/2 flex ">
            <span className="text-yellow-400 text-lg sm:text-xl md:text-2xl animate-flicker">🔥</span>
            <span className="text-yellow-400 text-lg sm:text-xl md:text-2xl animate-flicker">🔥</span>
            <span className="text-yellow-400 text-lg sm:text-xl md:text-2xl animate-flicker">🔥</span>
            <span className="text-yellow-400 text-lg sm:text-xl md:text-2xl animate-flicker">🔥</span>
            
          </div>
        )}
      </div>

      {/* Blow button */}
      {!blown && (
        <button
          onClick={handleBlow}
          className="px-8 sm:px-12 py-3 sm:py-4 bg-blue-500 text-white text-lg sm:text-xl font-bold rounded-full shadow-lg hover:scale-105 transition-transform"
        >
          BLOW
        </button>
      )}
       <Link href='/gift2'>
                          <button className="px-8 py-3 bg-pink-400 text-white rounded-full shadow-md hover:scale-105 transition-transform">
                              Next
                          </button>
                      </Link>
    </div>
  );
}