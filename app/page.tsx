'use client';

import { Suspense } from 'react';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { QuickStartSection } from '../components/QuickStartSection';
import { DetailView } from '../components/DetailView';
import { RightSidebar } from '../components/RightSidebar';
import { Footer } from '../components/Footer';
import { ARTICLES } from '../constants';
import { HomeContent } from './HomeContent';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      {/* 3-Column Layout */}
      <div className="flex flex-1 pt-16 w-full min-h-screen">
        {/* Left Sidebar - Fixed Width */}
        <Sidebar />
        
        {/* Main Content - Fluid */}
        <main className="flex-1 min-w-0 px-6 lg:px-8 bg-white">
          <Suspense fallback={<QuickStartSection />}>
            <HomeContent />
          </Suspense>
        </main>
      </div>
      <Footer />
    </div>
  );
}
