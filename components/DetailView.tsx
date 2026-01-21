'use client';

import React from 'react';
import { Article } from '../types';
import { TriangleIcon } from './Icons';

interface DetailViewProps {
  article: Article;
  onBack?: () => void;
}

export const DetailView: React.FC<DetailViewProps> = ({ article, onBack }) => {
  return (
    <div className="space-y-6">
      {/* Single large purple card with white triangle icon */}
      <div className="w-full aspect-[4/3] rounded-lg bg-purple-600 flex items-center justify-center mb-6">
        <TriangleIcon className="w-24 h-24 text-white" />
      </div>

      {/* Quickstart heading */}
      <h2 className="text-lg font-bold text-black mb-4">Quickstart</h2>

      {/* Lorem ipsum text - two paragraphs */}
      <div className="space-y-4 text-gray-600 text-sm font-normal leading-relaxed">
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
        </p>
        <p>
          Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
        </p>
      </div>
    </div>
  );
};
