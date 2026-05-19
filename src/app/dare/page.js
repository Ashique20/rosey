'use client';
import Link from "next/link";

export default function DarePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-[#f7f7f7]">
      {/* "HOW DARE YOU!" text */}
      <h1 className="text-blue-600 text-2xl font-bold uppercase tracking-wide">
        HOW DARE YOU!
      </h1>

      {/* GIF */}
      <img
        src="https://i.pinimg.com/originals/03/7b/37/037b375ab318e1f31a45192a01ba9b69.gif"
        alt="Dare GIF"
        className="w-72 h-72 object-contain"
      />

      {/* Single centered button */}
      <Link href='/sure'>
      <button className="px-12 py-4 bg-blue-500 text-white text-lg font-semibold rounded-full shadow-md hover:scale-105 transition-transform">
        TRY AGAIN
      </button>
      </Link>
    </div>
  );
}