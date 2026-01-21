'use client';

import React from 'react';
import { FOOTER_LINKS } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-gray-200 bg-gray-100 mt-auto py-6">
      <div className="w-full px-6 lg:px-8">
        <div className="flex flex-wrap gap-6">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-normal text-black hover:text-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 rounded"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
