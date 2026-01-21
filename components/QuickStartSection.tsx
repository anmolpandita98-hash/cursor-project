'use client';

import React from 'react';
import { ARTICLES } from '../constants';
import { QuickstartCard } from './QuickstartCard';
import { RightSidebar } from './RightSidebar';

export const QuickStartSection: React.FC = () => {
  const handleCardClick = (articleId: string) => {
    window.location.href = `/?id=${articleId}`;
  };

  return (
    <div className="flex flex-1 min-w-0">
      <div className="flex-1 min-w-0 py-8">
        {/* Header with title and refresh icon */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-black">QuickStart</h1>
          <button className="text-gray-600 hover:text-black transition-colors">
            <svg 
              className="w-5 h-5" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>

        {/* Two cards grid - Always visible */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {ARTICLES.map((article) => (
            <QuickstartCard 
              key={article.id} 
              article={article}
              onClick={() => handleCardClick(article.id)}
            />
          ))}
        </div>
      </div>

      {/* Right Sidebar */}
      <RightSidebar />
    </div>
  );
};
