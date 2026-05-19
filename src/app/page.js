'use client';

import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-pink-200 gap-6">
      {/* Click Here button navigates to /birthday */}
      <Link href="/birthday">
        <button className="px-12 py-4 bg-pink-500 text-white text-xl font-bold rounded-full shadow-lg hover:scale-105 transition-transform">
          Click Here
        </button>
      </Link>

      {/* Teddy GIF below the button */}
      <img
        src="https://i.pinimg.com/originals/8b/c8/25/8bc82544ef312c696b66dac6ea3c957d.gif"
        alt="Birthday Teddy"
        className="w-72 h-52 object-contain"
      />
    </div>
  );
}