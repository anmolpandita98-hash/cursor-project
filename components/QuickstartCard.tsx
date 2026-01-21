'use client';

import React from 'react';
import { Article } from '../types';
import { TriangleIcon, DotsIcon } from './Icons';

interface QuickstartCardProps {
  article: Article;
  onClick?: () => void;
}

export const QuickstartCard: React.FC<QuickstartCardProps> = ({ article, onClick }) => {
  const IconComponent = article.iconType === 'triangle' ? TriangleIcon : DotsIcon;

  return (
    <article 
      className="group cursor-pointer"
      onClick={onClick}
    >
      {/* Card with gradient or solid background */}
      <div 
        className={`aspect-[4/3] w-full rounded-lg flex items-center justify-center mb-4 transition-transform hover:scale-[1.02] ${
          article.isGradient 
            ? 'bg-gradient-to-r from-orange-500 to-purple-600' 
            : 'bg-purple-600'
        }`}
      >
        {article.iconType === 'triangle' ? (
          <TriangleIcon className="w-20 h-20 text-black" />
        ) : (
          <IconComponent className="w-20 h-20 text-white" />
        )}
      </div>
      
      {/* Text below card */}
      <h3 className="font-bold text-black text-lg mb-2">{article.title}</h3>
      <p className="text-sm text-gray-600 font-normal leading-relaxed">
        {article.description}
      </p>
    </article>
  );
};
