'use client';

import React from 'react';
import { NAV_LINKS } from '../constants';

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-gray-100 border-b border-gray-200 z-50 h-16">
      <div className="w-full h-full px-6 lg:px-8 flex items-center justify-between">
        {/* Logo - Left Aligned */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="w-6 h-6 bg-black rounded"></div>
          <span className="font-semibold text-base text-black">Manifest</span>
        </div>

        {/* Navigation Links - Center */}
        <div className="hidden lg:flex items-center gap-6 flex-1 justify-center max-w-2xl mx-auto">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-normal text-black hover:text-gray-700 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Side - Search and Action Buttons */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Search Input with Icon */}
          <div className="hidden md:flex items-center relative">
            <svg 
              className="absolute left-3 w-4 h-4 text-gray-400" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search or Ask"
              className="pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-300 w-40 lg:w-48 placeholder:text-gray-400"
            />
          </div>
          
          {/* Grid/Menu Icon */}
          <button className="hidden md:flex items-center justify-center w-8 h-8 text-gray-600 hover:text-black transition-colors">
            <svg 
              className="w-5 h-5" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </button>
          
          {/* Get Trials App Button */}
          <button className="bg-purple-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-purple-700 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 whitespace-nowrap">
            Get Trials App
          </button>
        </div>
      </div>
    </nav>
  );
};
