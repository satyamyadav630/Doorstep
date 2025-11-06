import React from 'react';
import logo from '../assets/logo.png'
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10 py-5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Logo & About */}
        <div>
          <img className='w-28 h-12  cursor-pointer transition-transform duration-300 ' src={logo} alt="" />
          <p className="mt-3 text-sm leading-relaxed">
            Hassle-free home services at your doorstep — from electrical and plumbing
            to AC repair, cleaning, and carpentry. Quick. Reliable. Affordable.
          </p>
          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-indigo-400">Facebook</a>
            <a href="#" className="hover:text-indigo-400">Instagram</a>
            <a href="#" className="hover:text-indigo-400">LinkedIn</a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold text-white">Our Services</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#" className="hover:text-indigo-400">Electrical Repair</a></li>
            <li><a href="#" className="hover:text-indigo-400">Plumbing</a></li>
            <li><a href="#" className="hover:text-indigo-400">AC Maintenance</a></li>
            <li><a href="#" className="hover:text-indigo-400">Home Cleaning</a></li>
            <li><a href="#" className="hover:text-indigo-400">Carpentry</a></li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white">Quick Links</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#" className="hover:text-indigo-400">About Us</a></li>
            <li><a href="#" className="hover:text-indigo-400">Contact</a></li>
            <li><a href="#" className="hover:text-indigo-400">FAQs</a></li>
            <li><a href="#" className="hover:text-indigo-400">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-semibold text-white">Stay Updated</h3>
          <p className="mt-3 text-sm">
            Subscribe to get service offers and updates.
          </p>
          <form className="mt-4 flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 rounded-l-md bg-gray-800 text-sm border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-r-md hover:bg-indigo-500"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm">
        © {new Date().getFullYear()} DoorStep. All rights reserved.
      </div>
    </footer>

  );
};

export default Footer;
