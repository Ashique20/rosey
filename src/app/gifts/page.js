'use client';

import Link from "next/link";

export default function GiftPage() {
  const gifts = [
    { href: "/gift1", delay: "delay-100" },
    { href: "/gift2", delay: "delay-300" },
    { href: "/gift3", delay: "delay-500" },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-[#f7f7f7]">
      {/* Title */}
      <h1 className="text-4xl text-blue-500 font-bold font-[Comic+Neue] text-center">
        Gift for you
      </h1>
      <p className="text-gray-500 text-sm text-center">click any gift to open</p>

      {/* Gifts row */}
      <div className="flex gap-6">
        {gifts.map((gift, i) => (
          <Link key={i} href={gift.href}>
            <div
              className={`w-24 h-24 bg-blue-300 rounded-xl shadow-lg flex items-center justify-center transform transition-transform duration-300 hover:scale-110 cursor-pointer 
              opacity-0 animate-fadeIn ${gift.delay}`}
            >
              <span className="text-4xl">🎁</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}