import React, { useState, useEffect, useRef } from "react"

import { TbLogin2, TbBrandCpp, TbChevronLeft, TbChevronRight } from "react-icons/tb"
import { BsMenuButtonWideFill } from "react-icons/bs"
import { FaReact, FaJava, FaJsSquare } from "react-icons/fa"

import fotosaya from '@/assets/img/foto-saya.png'

const DataTools = [
    {
        id: '01',
        icon: <FaReact className="text-blue-400 text-5xl md:text-6xl drop-shadow-[0_0_15px_rgba(96,165,250,0.6)]" />, 
        name: 'React',
        desc: 'Membangun UI yang reaktif, cepat, dan menyenangkan dengan komponen modular.', 
        gradient: 'from-blue-600/30 via-slate-900/90 to-slate-950',
        glowColor: 'shadow-blue-500/20 border-blue-500/40',
        accentColor: 'text-blue-400'
    }, 
    {
        id: '02',
        icon: <FaJsSquare className="text-yellow-400 text-5xl md:text-6xl drop-shadow-[0_0_15px_rgba(250,204,21,0.6)]" />, 
        name: 'JavaScript',
        desc: 'Fondasi utama interaktivitas web modern dengan logika asynchronous yang solid.', 
        gradient: 'from-yellow-500/20 via-slate-900/90 to-slate-950',
        glowColor: 'shadow-yellow-500/20 border-yellow-500/40',
        accentColor: 'text-yellow-400'
    }, 
    {
        id: '03',
        icon: <FaJava className="text-amber-500 text-5xl md:text-6xl drop-shadow-[0_0_15px_rgba(245,158,11,0.6)]" />, 
        name: 'Java',
        desc: 'Pengembangan sistem backend enterprise yang tangguh dan aman.', 
        gradient: 'from-amber-600/20 via-slate-900/90 to-slate-950',
        glowColor: 'shadow-amber-500/20 border-amber-500/40',
        accentColor: 'text-amber-400'
    }, 
    {
        id: '04',
        icon: <TbBrandCpp className="text-cyan-400 text-5xl md:text-6xl drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]" />, 
        name: 'C++',
        desc: 'Performa tingkat tinggi untuk algoritma kompleks dan sistem berkecepatan tinggi.', 
        gradient: 'from-cyan-600/20 via-slate-900/90 to-slate-950',
        glowColor: 'shadow-cyan-500/20 border-cyan-500/40',
        accentColor: 'text-cyan-400'
    }
]

function LandingPage() {
    const [isVisible, setVisible] = useState(false)
    const [isMove, setMove] = useState(false)
    const [isNav, setNav] = useState(false)
    const [activeIndex, setActiveIndex] = useState(0)

    const domRef = useRef()
    const touchStartX = useRef(0)
    const touchStartY = useRef(0)
    const isScrolling = useRef(false)

    const handleMenu = () => setNav(prev => !prev)
    const handleNext = () => { setActiveIndex((prev) => (prev + 1) % DataTools.length) }
    const handlePrev = () => { setActiveIndex((prev) => (prev - 1 + DataTools.length) % DataTools.length) }
    const handleWheel = (e) => {
        if (isScrolling.current) return
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
            if (Math.abs(e.deltaX) < 20) return

            isScrolling.current = true
            if (e.deltaX > 0) { handleNext() }
            else if (e.deltaX < 0) { handlePrev() }
            setTimeout(() => { 
                isScrolling.current = false 
            }, 600)
        }
    }

    const handleTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX
        touchStartY.current = e.touches[0].clientY
    }

    const handleTouchEnd = (e) => {
        const touchEndX = e.changedTouches[0].clientX
        const touchEndY = e.changedTouches[0].clientY
        const diffX = touchStartX.current - touchEndX
        const diffY = touchStartY.current - touchEndY
        
        if (Math.abs(diffX) > Math.abs(diffY)) {
            if (diffX > 50) handleNext() 
            if (diffX < -50) handlePrev() 
        }
    }

    useEffect(() => {
        const observer = new IntersectionObserver(entries => { entries.forEach(entry => { setMove(entry.isIntersecting) }) }, { threshold: 0.1 })

        if (domRef.current) { observer.observe(domRef.current) }
        const time = setTimeout(() => { setVisible(true) }, 700)
        return () => clearTimeout(time)
    }, [])

    return (
        <div
            ref={domRef}
            className="w-full min-h-screen bg-ink-Black font-poppins overflow-y-auto scroll-smooth scrollbar-none relative selection:bg-ink-Orange selection:text-white"
        >
            {/* Toggle Button Menu */}
            <button 
                onClick={handleMenu} 
                className={`bg-ink-Orange/70 p-2 rounded-full fixed z-50 text-ink-50 text-2xl md:text-4xl duration-500 ease-in-out cursor-pointer hover:scale-110 transition-all ${isVisible ? 'translate-y-0' : '-translate-y-20'}
                            ${isNav ? 'top-25 right-5' : 'top-5 right-5'}`}
            >
                <BsMenuButtonWideFill />
            </button>

            {/* Navigation Bar */}
            <nav className={`w-full h-auto top-0 left-0 p-4 md:p-5 bg-ink-AlabasterGrey/35 backdrop-blur-md rounded-b-2xl flex justify-between items-center fixed z-40 transition-transform duration-500 ease-in-out ${isNav ? 'translate-y-0' : '-translate-y-full'}`}>
                <div className='flex-1 p-2 items-center'>
                    <strong className='text-xl md:text-2xl text-ink-AlabasterGrey font-extrabold tracking-wider'>
                        PORTFOLIO
                    </strong>
                </div>

                <div className='flex justify-end items-center'>
                    <div className='flex items-center gap-2 text-ink-AlabasterGrey p-2 hover:bg-ink-AlabasterGrey/10 rounded-2xl cursor-pointer active:scale-95 transition-all'>
                        <TbLogin2 className="text-xl" />
                        <span className="text-sm md:text-base font-semibold">LOGIN</span>
                    </div>
                </div>
            </nav>

            {/* MAIN */}
            <main 
                onClick={() => { if (isNav) setNav(false) }} 
                className={`flex flex-col-reverse lg:flex-row w-full min-h-screen justify-center items-center p-6 md:p-12 lg:p-20 gap-10 transition-all duration-300 ${isNav ? 'blur-xl' : 'blur-none'}`}
            >
                {/* Left */}
                <div className='w-full lg:w-1/2 flex flex-col justify-center items-start text-left'>
                    <article className="flex flex-col justify-center gap-3 w-full">
                        <h2 className="bg-ink-White/15 text-ink-White w-fit rounded-t-2xl rounded-br-2xl px-4 py-1 text-sm md:text-base font-medium backdrop-blur-sm border border-white/10">
                            HI i'm
                        </h2>
                        <strong className="font-extrabold text-3xl md:text-5xl text-ink-Orange leading-tight">
                            Arisula Buamona S.Kom
                        </strong>
                        <p className="text-ink-White text-sm md:text-lg">
                            Full Stack Engineer ~ Researcher ~ Network Engineer
                        </p>
                        <hr className="border-ink-White/20 w-full my-2" />
                        <p className="text-ink-AlabasterGrey/70 text-xs md:text-sm">
                            Open for Full-Time & Freelance Projects
                        </p>
                    </article>
                </div>

                {/* Right */}
                <div className='w-full lg:w-1/2 flex justify-center items-center'>
                    <div className="w-48 h-48 md:w-72 md:h-72 lg:w-96 lg:h-96 overflow-hidden shadow-[0_0_50px_rgba(255,255,255,0.3)] lg:shadow-[0_0_80px_rgba(255,255,255,0.5)] transition-all duration-300 hover:scale-105 rounded-full border-2 border-white/20">
                        <img 
                            src={fotosaya}
                            className="w-full h-full object-cover rounded-full"
                            alt="Foto Arisula"
                        />
                    </div>
                </div>
            </main>

            {/* ABOUT ME */}
            <section className={`text-ink-White w-full min-h-screen grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 p-6 md:p-16 items-center ${isNav ? 'blur-xl' : 'blur-none'}`}>
                
                {/* Card 1 */}
                <div className="md:col-span-1 flex flex-col justify-center items-start">
                    <h1 className='text-xl md:text-3xl mb-2 leading-relaxed'>
                        <span className="text-ink-Orange font-extrabold">Why</span> Hire Me for <br />Your Next <span className='text-ink-Orange font-extrabold'>Project?</span>
                    </h1>
                    <hr className='w-full border-ink-White/20 mb-3' />
                    <p className='text-sm md:text-base text-ink-AlabasterGrey/80'>
                        I'm a <span className='underline text-white font-semibold'>full stack Engineer specialist,</span> and available for collaborative projects.
                    </p>
                </div>

                {/* Card 2 */}
                <div className="md:col-span-1 flex flex-col justify-center items-start">
                    <h1 className='text-xl md:text-3xl mb-2 leading-relaxed'>
                        <span className="font-extrabold">Data Security</span> is my priority <br />for all <span className='font-extrabold'>Projects</span>
                    </h1>
                    <hr className='w-full border-ink-White/20 mb-3' />
                    <p className='text-sm md:text-base text-ink-AlabasterGrey/80'>
                        I always ensure that user data is <span className='underline font-bold text-white'>protected</span> from threats, and maximize all services according to needs.
                    </p>
                </div>

                {/* Card 3 */}
                <div className="md:col-span-2 lg:col-span-1 flex flex-col justify-center items-start">
                    <h1 className='text-xl md:text-3xl mb-2 leading-relaxed'>
                        <span className="font-extrabold">Engineering Research</span>
                    </h1>
                    <hr className='w-full border-ink-White/20 mb-3' />
                    <p className='text-sm md:text-base text-ink-AlabasterGrey/80'>
                        Leveraging new ideas in software development <span className='underline font-bold text-white'>protected</span> from threats.
                    </p>
                </div>

            </section>
            
            {/* CAROUSEL TOOLS */}
            <section className={`text-ink-White w-full min-h-screen flex flex-col justify-center items-center py-16 overflow-hidden relative select-none ${isNav ? 'blur-xl' : 'blur-none'}`}>
                
                {/* Header Title */}
                <div className="text-center mb-8 md:mb-12 z-20">
                    <h1 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-linear-to-r from-ink-Orange via-amber-300 to-white tracking-wider uppercase">
                        My Tech Stack
                    </h1>
                    <p className="text-xs md:text-sm text-ink-AlabasterGrey/60 mt-2 font-medium">
                        Swipe kartu atau klik tombol navigasi
                    </p>
                </div>

                {/* Carousel Area */}
                <div className="relative w-full max-w-5xl flex justify-center items-center px-4">
                    
                    {/* Tombol Panah Kiri */}
                    <button 
                        onClick={handlePrev}
                        className="absolute left-2 md:left-8 z-40 p-3 rounded-full bg-white/5 border border-white/10 text-white/80 hover:text-white hover:bg-white/15 backdrop-blur-md transition-all active:scale-95 cursor-pointer"
                        aria-label="Previous tool"
                    >
                        <TbChevronLeft className="text-2xl" />
                    </button>

                    {/* Carousel Container */}
                    <div 
                        onWheel={handleWheel}
                        onTouchStart={handleTouchStart}
                        onTouchEnd={handleTouchEnd}
                        className="relative w-full h-105 md:h-115 flex justify-center items-center cursor-grab active:cursor-grabbing"
                    >
                        {DataTools.map((tool, index) => {
                            const isCenter = index === activeIndex
                            const isLeft = index === (activeIndex - 1 + DataTools.length) % DataTools.length
                            const isRight = index === (activeIndex + 1) % DataTools.length
                            let positionStyle = "opacity-0 scale-50 z-0 pointer-events-none translate-x-0"
                            
                            if (isCenter) {positionStyle = `opacity-100 scale-100 z-30 translate-x-0 shadow-2xl ${tool.glowColor} border-t-2`}
                            else if (isLeft) {positionStyle = "opacity-40 scale-80 z-10 -translate-x-[65%] md:-translate-x-[85%] blur-[1px] hover:opacity-70 cursor-pointer"} 
                            else if (isRight) { positionStyle = "opacity-40 scale-80 z-10 translate-x-[65%] md:translate-x-[85%] blur-[1px] hover:opacity-70 cursor-pointer"}

                            return (
                                <div 
                                    key={tool.id} 
                                    onClick={() => {
                                        if (isLeft) handlePrev()
                                        if (isRight) handleNext()
                                    }}
                                    className={`absolute w-72 md:w-80 h-95 md:h-105 rounded-3xl p-6 md:p-8 flex flex-col justify-between items-center text-center backdrop-blur-2xl bg-linear-to-b ${tool.gradient} border border-white/10 transition-all duration-500 ease-out transform ${positionStyle}`}
                                >
                                    {/* Card Top: ID Badge */}
                                    <div className="w-full flex justify-between items-center">
                                        <span className="text-xs font-mono tracking-widest text-white/40 uppercase">
                                            TOOL // {tool.id}
                                        </span>
                                        <div className="w-2 h-2 rounded-full bg-ink-Orange animate-pulse" />
                                    </div>

                                    {/* Tool Name */}
                                    <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-wide mt-2">
                                        {tool.name}
                                    </h2>

                                    {/* Dedicated Icon Box */}
                                    <div className="my-2 p-5 rounded-2xl bg-white/5 border border-white/10 shadow-inner backdrop-blur-md flex items-center justify-center transition-transform duration-300 hover:scale-110">
                                        {tool.icon}
                                    </div>

                                    {/* Card Bottom: Description */}
                                    <p className="text-xs md:text-sm text-ink-AlabasterGrey/80 leading-relaxed font-light">
                                        {tool.desc}
                                    </p>

                                    {/* Accent Bottom Line */}
                                    <div className={`w-12 h-1 rounded-full bg-current ${tool.accentColor} opacity-70 mt-2`} />
                                </div>
                            )
                        })}
                    </div>

                    {/* Tombol Panah Kanan */}
                    <button 
                        onClick={handleNext}
                        className="absolute right-2 md:right-8 z-40 p-3 rounded-full bg-white/5 border border-white/10 text-white/80 hover:text-white hover:bg-white/15 backdrop-blur-md transition-all active:scale-95 cursor-pointer"
                        aria-label="Next tool"
                    >
                        <TbChevronRight className="text-2xl" />
                    </button>
                </div>

                {/* Sleek Horizontal Scroll Indicator Bar */}
                <div className="flex items-center gap-3 mt-8 z-20 bg-white/5 backdrop-blur-md px-6 py-3 rounded-full border border-white/10">
                    {DataTools.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveIndex(idx)}
                            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                                idx === activeIndex 
                                    ? 'w-10 bg-ink-Orange shadow-[0_0_12px_rgba(249,115,22,0.8)]' 
                                    : 'w-2 bg-white/20 hover:bg-white/50'
                            }`}
                            aria-label={`Go to slide ${idx + 1}`}
                        />
                    ))}
                </div>
            </section>
        </div>
    )
}

export default LandingPage