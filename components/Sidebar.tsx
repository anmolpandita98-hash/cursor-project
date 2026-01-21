'use client';

import React from 'react';
import { CATEGORIES, SOLUTIONS_LIST } from '../constants';
import { 
  NetworkIcon, 
  SquareDIcon, 
  LightningIcon,
  AIBrainIcon,
  EnvelopeIcon,
  DocumentsIcon,
  SkullIcon,
  MonitorIcon
} from './Icons';

export const Sidebar: React.FC = () => {
  const getCategoryIcon = (iconType: string) => {
    switch (iconType) {
      case 'network':
        return <NetworkIcon className="w-5 h-5" />;
      case 'square-d':
        return <SquareDIcon className="w-5 h-5" />;
      case 'lightning':
        return <LightningIcon className="w-5 h-5" />;
      default:
        return null;
    }
  };

  const getSolutionIcon = (iconType: string) => {
    switch (iconType) {
      case 'ai-brain':
        return <AIBrainIcon className="w-5 h-5" />;
      case 'envelope':
        return <EnvelopeIcon className="w-5 h-5" />;
      case 'documents':
        return <DocumentsIcon className="w-5 h-5" />;
      case 'skull':
        return <SkullIcon className="w-5 h-5" />;
      case 'monitor':
        return <MonitorIcon className="w-5 h-5" />;
      default:
        return null;
    }
  };

  return (
    <aside className="w-64 border-r border-gray-200 h-[calc(100vh-64px)] sticky top-16 py-6 px-6 hidden md:block overflow-y-auto bg-white flex-shrink-0 flex flex-col">
      {/* Category One Header */}
      <div className="text-xs font-bold text-black uppercase tracking-wider mb-4">
        Category One
      </div>

      {/* Category Items */}
      <div className="space-y-1 mb-6">
        {CATEGORIES[0].items.map((item) => (
          <button
            key={item.id}
            className="flex items-center gap-3 w-full py-2 px-2 text-sm font-normal text-black hover:bg-gray-50 transition-colors rounded focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-1"
          >
            {getCategoryIcon(item.icon)}
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Separator */}
      <div className="border-t border-gray-200 my-4"></div>

      {/* Solutions Section */}
      <div className="flex-1">
        <div className="text-xs font-bold text-black uppercase tracking-wider mb-4">
          Solutions
        </div>
        <div className="space-y-1">
          {SOLUTIONS_LIST.map((solution) => (
            <button
              key={solution.id}
              className="flex items-center gap-3 w-full py-2 px-2 text-sm font-normal text-black hover:bg-gray-50 transition-colors rounded focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-1"
            >
              {getSolutionIcon(solution.icon)}
              <span>{solution.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom CTA Button */}
      <div className="pt-4 border-t border-gray-200 mt-auto">
        <button className="w-full bg-purple-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-purple-700 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2">
          Get Trials App
        </button>
      </div>
    </aside>
  );
};
