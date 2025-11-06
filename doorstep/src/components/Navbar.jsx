import React from 'react'
import logo from '../assets/logo.png'
import { Link } from "react-router-dom";
const Navbar = () => {
    return (
        <div>
            <nav className="flex items-center justify-between p-4 md:px-16 lg:px-24 xl:px-32 border-b border-white/25 w-full">
                {/* <h1 className="text-3xl font-extrabold transition-all duration-300 hover:tracking-wide">
                    <span className="text-gray-900 font-roboto">Door</span>
                    <span className="text-indigo-600 font-poppins">step</span>
                </h1> */}
                <img className='w-28 h-12  cursor-pointer transition-transform duration-300 ' src={logo} alt="" />
                <ul id="menu" className="max-md:absolute max-md:h-full max-md:z-50 max-md:w-full max-md:top-0 max-md:-left-full transition-all duration-300 max-md:backdrop-blur max-md:bg-white/70 max-md:text-base flex flex-col md:flex-row items-center justify-center gap-8 font-medium">
                    <li className="hover:text-slate-500 text-base"><Link to="/">Home</Link></li>
                    <li className="hover:text-slate-500 text-base"><Link to="/services">Services</Link></li>
                    <li className="hover:text-slate-500 text-base"><Link to="/allpakage">Packages</Link></li>
                    <li className="hover:text-slate-500 text-base"><Link to="/women">Reviews</Link></li>
                    <li className="hover:text-slate-500 text-base"><Link to="/aboutus">About Us</Link></li>
                    <button id="close-menu"
                        className="md:hidden bg-gray-800 hover:bg-black text-white p-2 rounded-md aspect-square font-medium transition">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 6 6 18" />
                            <path d="m6 6 12 12" />
                        </svg>
                    </button>
                </ul>


                <button id="open-menu" className="md:hidden">
                    <svg className="size-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
                        strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>

                <button className="max-md:hidden px-6 py-3 text-white bg-blue-600 hover:bg-indigo-700 transition rounded-full">
                    Contact us
                </button>
            </nav>
        </div>
    )
}

export default Navbar