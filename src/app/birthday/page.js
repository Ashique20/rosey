'use client';
import Link from 'next/link';

export default function Birthday() {
    return (
        <div
            className="min-h-screen flex flex-col items-center justify-center gap-6 bg-cover bg-center relative"

        >
            {/* Overlay to make content pop */}
            <div className="absolute inset-0 bg-white"></div>

            {/* Content */}
            <div className="relative flex flex-col items-center justify-center gap-6">
                <img
                    src="https://www.funimada.com/assets/images/cards/big/bday-501.gif?__cf_chl_rt_tk=4WsIp8JzFyoMG.1NJB7OLnuViva2aHDnSMB1VVYTODo-1779200708-1.0.1.1-nubtiqh82hVXhneuKz...WmRXoe59hZvO_U0_WdhOt8"
                    alt="Birthday GIF"
                    className="w-72 h-72 object-contain"
                />

               <Link href='/sure'>
                <button className="px-12 py-4 bg-pink-500 text-white text-xl font-bold rounded-full shadow-lg hover:scale-105 transition-transform">
                    Next
                </button>
               </Link>
            </div>
        </div>
    );
}