'use client';

import { useSearchParams } from 'next/navigation';
import { QuickStartSection } from '../components/QuickStartSection';
import { DetailView } from '../components/DetailView';
import { RightSidebar } from '../components/RightSidebar';
import { ARTICLES } from '../constants';

export function HomeContent() {
  const searchParams = useSearchParams();
  const articleId = searchParams.get('id');
  const article = articleId ? ARTICLES.find(a => a.id === articleId) || ARTICLES[0] : null;

  if (article) {
    return (
      <div className="flex flex-1 min-w-0">
        <div className="flex-1 min-w-0 py-8">
          {/* Header with title and refresh icon */}
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-black">QuickStart</h1>
            <button 
              onClick={() => window.location.href = '/'}
              className="text-gray-600 hover:text-black transition-colors"
            >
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
          <DetailView article={article} />
        </div>
        <RightSidebar />
      </div>
    );
  }

  return <QuickStartSection />;
}
