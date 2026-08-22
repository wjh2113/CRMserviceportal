import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import NotificationsBanner from './components/NotificationsBanner';
import QuickLinks from './components/QuickLinks';
import KnowledgeCenter from './components/KnowledgeCenter';
import LearningCenter from './components/LearningCenter';
import FAQ from './components/FAQ';
import { NewsWidget, DownloadsWidget, StatsWidget } from './components/SidebarWidgets';
import Chatbot from './components/Chatbot';
import ThemeControls from './components/ThemeControls';
import DetailPage from './components/DetailPage';
import WelcomeMessage from './components/WelcomeMessage';
import { ThemeProvider, useTheme } from './ThemeContext';

function AppContent() {
  const { theme } = useTheme();
  const [layoutVersion, setLayoutVersion] = useState<'v1'|'v2'|'v3'>('v3');
  const [activeDetail, setActiveDetail] = useState<string | null>(null);
  
  const isBlue = theme === 'blue' || theme === 'blue-full';
  const isDark = theme === 'dark';

  // Listen to global navigation events from other components (like KnowledgeCenter)
  useEffect(() => {
    const handleNav = (e: any) => {
      if (e.detail && e.detail.title) {
        setActiveDetail(e.detail.title);
      }
    };
    window.addEventListener('navigate', handleNav);
    return () => window.removeEventListener('navigate', handleNav);
  }, []);

  return (
    <div className={`min-h-screen font-sans pb-20 transition-colors duration-300 ${
      isDark ? 'bg-gray-900 text-gray-100' : 
      isBlue ? 'bg-slate-50 text-gray-900' : 
      'bg-[#F8FAFC] text-gray-900'
    }`}>
      <ThemeControls version={layoutVersion} setVersion={setLayoutVersion} />
      <Header />
      
      <main className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 mt-6 space-y-6">
        {activeDetail ? (
          <DetailPage title={activeDetail} onBack={() => setActiveDetail(null)} />
        ) : layoutVersion === 'v1' ? (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-8">
                <Hero />
              </div>
              <div className="lg:col-span-4 flex flex-col">
                <QuickLinks onNavigate={setActiveDetail} />
              </div>
            </div>
            
            <NotificationsBanner />
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mt-6">
              <div className="lg:col-span-8">
                <KnowledgeCenter />
              </div>
              <div className="lg:col-span-4">
                <NewsWidget />
              </div>

              <div className="lg:col-span-8">
                <LearningCenter />
              </div>
              <div className="lg:col-span-4">
                <DownloadsWidget onNavigate={setActiveDetail} />
              </div>

              <div className="lg:col-span-8">
                <FAQ />
              </div>
              <div className="lg:col-span-4">
                <StatsWidget onNavigate={setActiveDetail} />
              </div>
            </div>
          </>
        ) : (
          /* V2 & V3 Layouts (V3 copies V2 structure, with KnowledgeCenter opening SharePoint PDF) */
          <>
            <WelcomeMessage />
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mt-6">
              {/* Row 1: CRM知识中心 & 我的常用 */}
              <div className="lg:col-span-8 flex flex-col">
                <KnowledgeCenter isV3={layoutVersion === 'v3'} />
              </div>
              <div className="lg:col-span-4 flex flex-col">
                <QuickLinks onNavigate={setActiveDetail} />
              </div>

              {/* Row 2: 培训中心 & 下载中心 */}
              <div className="lg:col-span-8 flex flex-col">
                <LearningCenter />
              </div>
              <div className="lg:col-span-4 flex flex-col">
                <DownloadsWidget onNavigate={setActiveDetail} />
              </div>

              {/* Row 3: FAQ & 运营数据看板 */}
              <div className="lg:col-span-8 flex flex-col">
                <FAQ />
              </div>
              <div className="lg:col-span-4 flex flex-col">
                <StatsWidget onNavigate={setActiveDetail} />
              </div>
            </div>
          </>
        )}
      </main>

      <Chatbot />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

