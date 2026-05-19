'use client';

import Link from "next/link";

export default function Sure() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-white">
            <h1 className="text-blue-600 text-2xl font-bold uppercase tracking-wide">
        Are you ready for the surprise!?
      </h1>
            {/* Centered GIF */}
            <img
                src="https://media.tenor.com/RlGJwue3AXAAAAAj/usagyuuun-love.gif"
                alt="Usagyuuun Love GIF"
                className="w-60 h-60 object-contain"
            />

            {/* Two buttons side by side */}
            <div className="flex gap-4">
                <Link href='/gifts'>
                    <button className="px-8 py-3 bg-blue-400 text-white rounded-full shadow-md hover:scale-105 transition-transform">
                        YES
                    </button>
                </Link>
                <Link href='/dare'>
                    <button className="px-8 py-3 bg-blue-400 text-white rounded-full shadow-md hover:scale-105 transition-transform">
                        NO
                    </button>
                </Link>
            </div>
        </div>
    );
}