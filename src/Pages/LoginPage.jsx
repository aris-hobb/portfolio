import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
    const navigate = useNavigate();
    
    // Gunakan 1 state untuk mengatur fase layar: 'welcome' | 'member' | 'admin'
    const [mode, setMode] = useState('welcome');

    // Timer default untuk memindahkan layar Welcome ke form Member setelah 2 detik
    useEffect(() => {
        const timer = setTimeout(() => { 
            setMode('member'); 
        }, 2000); // 2000ms = 2 detik
        
        return () => clearTimeout(timer);
    }, []);

    // Fungsi untuk toggle antara Admin dan Member
    const toggleMode = () => {
        setMode((prev) => (prev === 'member' ? 'admin' : 'member'));
    };

    return (
        // Layar Browser
        <div className="bg-ink-950 flex justify-center items-center w-full min-h-screen font-poppins">
            
            {/* Main Container - Relative & Overflow Hidden agar elemen absolute tidak tembus */}
            {/* Saya gunakan ukuran w-[800px] h-[550px] sebagai padanan proporsional */}
            <div className="w-full max-w-200 h-137.5 rounded-4xl flex relative overflow-hidden shadow-2xl">
                
                {/* =========================================
                    CARD ADMIN (Form Kiri)
                    Sembunyi di tengah (left-1/4), muncul ke kiri (left-0)
                ========================================= */}
                <div 
                    className={`absolute top-0 w-1/2 h-full p-8 md:p-12 flex flex-col justify-center z-10 transition-all duration-1000 ease-in-out
                        ${mode === 'admin' ? 'left-0 opacity-100' : 'left-1/4 opacity-0 pointer-events-none'}
                    `}
                >
                    <h1 className="text-3xl font-extrabold text-ink-950 mb-2">Admin Portal</h1>
                    <p className="text-ink-500 mb-8 text-sm">Masuk untuk mengelola sistem.</p>
                    
                    <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
                        <div>
                            <label className="block text-ink-700 text-sm font-semibold mb-2">Email Admin</label>
                            <input 
                                type="email" 
                                placeholder="admin@perusahaan.com"
                                className="w-full px-4 py-3 rounded-xl bg-white border border-ink-200 focus:outline-none focus:border-ink-500 focus:ring-1 focus:ring-ink-500 transition-all" 
                            />
                        </div>
                        <div>
                            <label className="block text-ink-700 text-sm font-semibold mb-2">Password</label>
                            <input 
                                type="password" 
                                placeholder="••••••••"
                                className="w-full px-4 py-3 rounded-xl bg-white border border-ink-200 focus:outline-none focus:border-ink-500 focus:ring-1 focus:ring-ink-500 transition-all" 
                            />
                        </div>
                        <button className="w-full py-3 mt-4 bg-ink-950 text-white font-bold rounded-xl hover:bg-ink-800 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer">
                            Login Admin
                        </button>
                    </form>
                </div>

                {/* =========================================
                    CARD MEMBER (Form Kanan)
                    Sembunyi di tengah (left-1/4), muncul ke kanan (left-1/2)
                ========================================= */}
                <div 
                    className={`bg-ink-50 absolute top-0 w-1/2 h-full p-8 md:p-12 flex flex-col justify-center z-10 transition-all duration-1000 ease-in-out
                        ${mode === 'member' ? 'left-1/2 opacity-100' : 'left-1/4 opacity-0 pointer-events-none'}
                    `}
                >
                    <h1 className="text-3xl font-extrabold text-ink-950 mb-2">Member Login</h1>
                    <p className="text-ink-500 mb-8 text-sm">Selamat datang kembali, pelanggan!</p>
                    
                    <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
                        <div>
                            <label className="block text-ink-700 text-sm font-semibold mb-2">Email</label>
                            <input 
                                type="email" 
                                placeholder="member@email.com"
                                className="w-full px-4 py-3 rounded-xl bg-white border border-ink-200 focus:outline-none focus:border-ink-500 focus:ring-1 focus:ring-ink-500 transition-all" 
                            />
                        </div>
                        <div>
                            <label className="block text-ink-700 text-sm font-semibold mb-2">Password</label>
                            <input 
                                type="password" 
                                placeholder="••••••••"
                                className="w-full px-4 py-3 rounded-xl bg-white border border-ink-200 focus:outline-none focus:border-ink-500 focus:ring-1 focus:ring-ink-500 transition-all" 
                            />
                        </div>
                        <button className="w-full py-3 mt-4 bg-ink-600 text-white font-bold rounded-xl hover:bg-ink-700 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer">
                            Login Member
                        </button>
                    </form>
                </div>

                {/* =========================================
                    WELCOME CARD (Overlay Melayang)
                    Z-Index paling tinggi (z-20) agar selalu menutupi form saat bergeser
                ========================================= */}
                <div 
                    className={`absolute top-0 w-1/2 h-full bg-linear-to-br from-ink-500 to-ink-800 text-white z-20 flex flex-col justify-center items-center p-10 transition-all duration-1000 ease-in-out shadow-2xl
                        ${mode === 'welcome' ? 'left-1/4 rounded-3xl scale-95' : ''}
                        ${mode === 'member' ? 'left-0 rounded-r-[100px] scale-100' : ''}
                        ${mode === 'admin' ? 'left-1/2 rounded-l-[100px] scale-100' : ''}
                    `}
                >
                    <h2 className="text-3xl font-bold mb-4 text-center">
                        {mode === 'welcome' ? 'Selamat Datang!' : (mode === 'member' ? 'Halo, Admin!' : 'Halo, Member!')}
                    </h2>
                    
                    <p className="text-center text-ink-100 mb-10 text-sm leading-relaxed">
                        {mode === 'welcome' 
                            ? 'Sistem sedang menyiapkan ruang kerja Anda...' 
                            : (mode === 'member' 
                                ? 'Punya akses penuh ke sistem? Masuk menggunakan akun administrator Anda.' 
                                : 'Ingin kembali berbelanja atau melihat portofolio? Masuk sebagai pelanggan.')}
                    </p>

                    {/* Tombol Toggle tidak muncul saat masih mode 'welcome' */}
                    {mode !== 'welcome' && (
                        <button 
                            onClick={toggleMode}
                            className="border border-white/50 bg-white/10 backdrop-blur-md px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-ink-900 transition-all duration-300 active:scale-95 cursor-pointer"
                        >
                            {mode === 'member' ? 'Masuk sebagai Admin' : 'Masuk sebagai Member'}
                        </button>
                    )}
                </div>

            </div>
        </div>
    );
} 

export default LoginPage;