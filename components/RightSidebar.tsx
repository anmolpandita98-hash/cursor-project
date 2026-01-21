'use client';

import React from 'react';
import { BROKER_SOLUTIONS } from '../constants';

export const RightSidebar: React.FC = () => {
  return (
    <aside className="w-64 border-l border-gray-200 py-6 px-6 sticky top-16 hidden lg:block bg-white h-[calc(100vh-64px)] overflow-y-auto flex-shrink-0">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-5 h-5 flex items-center justify-center">
          <span className="text-lg font-bold text-black">W</span>
        </div>
        <span className="text-xs font-normal text-black">Available on this</span>
      </div>

      <div className="space-y-1">
        {BROKER_SOLUTIONS.map((link, i) => (
          <a
            key={i}
            href="#"
            className="block py-2 text-sm font-normal text-black hover:text-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-1 rounded"
          >
            {link}
          </a>
        ))}
      </div>
    </aside>
  );
};
