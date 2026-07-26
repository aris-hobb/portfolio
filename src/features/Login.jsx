import {useState, useEffect } from "react"

function Login(){
    return(
        <div className={`bg-ink-Black w-full h-screen p-10 flex justify-center items-center`}>
            <section className={`bg-ink-AlabasterGrey w-full max-w-md rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-lg`}>
                <header className="p-4 flex flex-col text-center">
                    <strong className={`flex flex-1 justify-center items-end text-2xl`}>LOGIN</strong>
                    <p className={`flex-1 flex justify-center text-gray-500 text-sm`}>Please input email and password to get an access</p>
                </header>
                <form className={`w-full h-full row-span-2 p-2`}>
                    <div className={`flex flex-row justify-center items-end`}>
                        <label className={`flex-1`}>Email</label>
                        <input type="email" className={`flex bg-white outline-black p-2 rounded-2xl`} />
                    </div>

                    <div className={`mt-3 flex flex-row justify-center items-end`}>
                        <label className={`flex-1`}>Password</label>
                        <input type="password" className={`flex bg-white outline-black p-2 rounded-2xl`} />
                    </div>

                    <button className={`bg-ink-Orange flex flex-row justify-center items-end p-1 pl-5 pr-5 rounded-3xl mt-10 transition-transform duration-150 hover:bg-ink-Orange/80 hover:scale-105 active:scale-95`}>
                        LOGIN
                    </button>
                    <hr className={`w-full mt-10`} />
                    <p className={`text-center text-gray-500 mt-2`}>ATAU</p>

                    <button 
                        type="button" 
                        className="w-full mt-2 flex items-center justify-center gap-3 bg-white border border-gray-300 rounded-lg p-3 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-200 transition-all duration-200 hover:scale-105 hover:shadow-none active:scale-95 active:shadow-2xl"
                    >
                        {/* Ikon G Google resmi (SVG) */}
                        <svg className="w-5 h-5" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M47.532 24.5528C47.532 22.9214 47.3997 21.2811 47.1175 19.6761H24.48V28.9181H37.4434C36.9055 31.8988 35.177 34.5356 32.6461 36.2111V42.2078H40.3801C44.9217 38.0278 47.532 31.8547 47.532 24.5528Z" fill="#4285F4"/>
                            <path d="M24.48 48.0016C30.9529 48.0016 36.4116 45.8764 40.3888 42.2078L32.6549 36.2111C30.5031 37.675 27.7252 38.5039 24.4888 38.5039C18.2275 38.5039 12.9187 34.2798 11.0139 28.6006H3.03296V34.7825C7.10718 42.8868 15.4056 48.0016 24.48 48.0016Z" fill="#34A853"/>
                            <path d="M11.0051 28.6006C9.99973 25.6199 9.99973 22.3922 11.0051 19.4115V13.2296H3.03296C-0.371021 20.0112 -0.371021 28.0009 3.03296 34.7825L11.0051 28.6006Z" fill="#FBBC04"/>
                            <path d="M24.48 9.49932C27.9016 9.44641 31.2086 10.7339 33.6869 13.0973L40.5387 6.24553C36.2 2.17101 30.4038 -0.068932 24.48 0.00161733C15.4056 0.00161733 7.10718 5.11644 3.03296 13.2296L11.0051 19.4115C12.901 13.7235 18.2187 9.49932 24.48 9.49932Z" fill="#EA4335"/>
                        </svg>
                        Sign in with Google
                    </button>
                </form>
            </section>
        </div>
    )
}

export default Login