import React from "react";

function NotFoundPage() {
    return (
        <div className='bg-ink-Black flex w-full h-screen justify-center items-center font-poppins p-5'>
            <main className='flex flex-1 flex-col w-full h-auto justify-center items-center'>
                <svg className="w-full max-w-90 h-auto overflow-visible" viewBox="0 0 360 200">
                    <path d="M 95 125 Q 130 140 165 125" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" />
                    <path d="M 195 125 Q 230 140 265 125" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" />

                    {/* -- 2. Sklera (Bagian Putih Mata) -- */}
                    {/* Menggunakan ellipse agar bentuk matanya secara natural sedikit mengoval */}
                    <ellipse cx="130" cy="95" rx="35" ry="40" fill="white" />
                    <ellipse cx="230" cy="95" rx="35" ry="40" fill="white" />
                    
                    {/* -- 3. GRUP: Dua Pupil yang Bergerak Sinkron -- */}
                    <g>
                        {/* 
                            Animasi Translasi (Melirik Kiri - Tengah - Kanan)
                            T=0.0 : Tengah
                            T=0.1 - 0.4: Melirik & Jeda di Kiri
                            T=0.5 : Melewati Tengah
                            T=0.6 - 0.9: Melirik & Jeda di Kanan
                            T=1.0 : Kembali ke Tengah
                        */}
                        <animateTransform 
                            attributeName="transform" 
                            type="translate"
                            values="0 0; -20 3; -20 3; 0 0; 20 3; 20 3; 0 0" 
                            keyTimes="0; 0.1; 0.4; 0.5; 0.6; 0.9; 1"
                            dur="6s" 
                            repeatCount="indefinite"
                        />
                        
                        <ellipse cx="130" cy="95" rx="14" ry="14" fill="#000000">
                            <animate 
                                attributeName="rx" 
                                values="14; 9; 9; 14; 9; 9; 14" 
                                keyTimes="0; 0.1; 0.4; 0.5; 0.6; 0.9; 1"
                                dur="6s" 
                                repeatCount="indefinite" 
                            />
                        </ellipse>
                        
                        <ellipse cx="230" cy="95" rx="14" ry="14" fill="#000000">
                            <animate 
                                attributeName="rx" 
                                values="14; 9; 9; 14; 9; 9; 14" 
                                keyTimes="0; 0.1; 0.4; 0.5; 0.6; 0.9; 1"
                                dur="6s" 
                                repeatCount="indefinite" 
                            />
                        </ellipse>
                    </g>
                </svg>

                <div className="w-auto p-1 flex flex-col h-auto justify-center items-center gap-2 mt-4">
                    <h1 className='text-ink-White flex flex-1 font-extrabold text-7xl tracking-wider'>
                        404
                    </h1>
    
                    <p className="flex flex-1 text-ink-White text-center font-medium tracking-wide mt-2">
                        <span className='text-ink-Orange font-extrabold underline underline-offset-5'>Sorry</span>, We could not found your Destination,
                    </p>
                </div>
            </main>
        </div>
    );
}

export default NotFoundPage;