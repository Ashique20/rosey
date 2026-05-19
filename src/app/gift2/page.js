'use client';

import Link from "next/link";

export default function Gift2Page() {
    return (
        <div
            className="min-h-screen flex flex-col items-center justify-between px-4 py-6 bg-cover bg-center"
            style={{
                backgroundImage:
                    "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0rmrzy0Qh0p2vub5zs_NRcPhPJmBqHzDTJg&s')",
            }}
        >
            {/* Top heading */}
            <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center drop-shadow-lg mt-4">
                I miss us 💔🥺
            </h1>

            {/* Middle photo frames */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-4 w-full max-w-lg">
                {/* Frame 1 */}
                <div className="w-48 sm:w-40 md:w-48 lg:w-52 aspect-square rounded-xl shadow-2xl border-4 border-white/60 overflow-hidden relative">
                    <img
                        src="https://i.ibb.co/gLW8czfJ/Weixin-Image-20260520011548.jpg"
                        className="w-full h-full object-contain"
                    />
                </div>

                {/* Frame 2 */}
                <div className="w-48 sm:w-40 md:w-48 lg:w-52 aspect-square rounded-xl shadow-2xl border-4 border-white/60 overflow-hidden relative">
                    <img
                        src="https://i.ibb.co/wZgcZwcH/Weixin-Image-20260520011556.jpg"
                        alt="Chat memory"
                        className="w-full h-full object-contain"
                    />
                </div>


            </div>

            {/* Bottom text */}
            <div className="text-center mt-4 mb-4 px-2">
                <h2 className="text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold drop-shadow-lg">
                    I love you ❤️💖🥹
                </h2>
                <p className="text-white/90 text-sm sm:text-base md:text-lg mt-1 drop-shadow-md">
                    Forever and always 💞✨
                </p>
            </div>

          
        </div>
    );
}