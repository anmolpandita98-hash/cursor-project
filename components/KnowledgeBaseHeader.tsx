'use client';

import React from 'react';
import { ViewMode } from '../types';
import { GridIcon, ListIcon } from './Icons';

interface KnowledgeBaseHeaderProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

export const KnowledgeBaseHeader: React.FC<KnowledgeBaseHeaderProps> = ({ 
  viewMode, 
  onViewModeChange 
}) => {
  return (
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Knowledge Base</h1>
      
      {/* QuickStart Section Header with View Toggle - Same Line */}
      <div className="flex items-center justify-between mt-8 mb-6">
        <h2 className="text-xl font-medium text-slate-900">QuickStart</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onViewModeChange(ViewMode.GRID)}
            aria-label="Grid view"
            className={`p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 ${
              viewMode === ViewMode.GRID
                ? 'bg-slate-100 text-black'
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
            }`}
          >
            <GridIcon className="w-5 h-5" />
          </button>
          <button
            onClick={() => onViewModeChange(ViewMode.LIST)}
            aria-label="List view"
            className={`p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 ${
              viewMode === ViewMode.LIST
                ? 'bg-slate-100 text-black'
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
            }`}
          >
            <ListIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
