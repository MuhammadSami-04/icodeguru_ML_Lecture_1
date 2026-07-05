import { useState, useEffect } from 'react';
import { PageId } from './types';

// Core Components
import LandingPage from './components/LandingPage';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Page Views
import DashboardOverview from './components/DashboardOverview';
import PageIntroduction from './components/PageIntroduction';
import PageAiMldl from './components/PageAiMldl';
import PageTypesMl from './components/PageTypesMl';
import PageSupervised from './components/PageSupervised';
import PageUnsupervised from './components/PageUnsupervised';
import PageComparison from './components/PageComparison';
import PageApplications from './components/PageApplications';
import PageQuiz from './components/PageQuiz';
import PageSummary from './components/PageSummary';
import PageReferences from './components/PageReferences';

export default function App() {
  const [isDashboardOpen, setIsDashboardOpen] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [completedPages, setCompletedPages] = useState<PageId[]>(['home']);
  const [themeVariant, setThemeVariant] = useState<'ice' | 'breeze'>('ice');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  // Auto-mark visited pages as completed to fill progress meter naturally
  useEffect(() => {
    if (isDashboardOpen && !completedPages.includes(currentPage)) {
      setCompletedPages((prev) => [...prev, currentPage]);
    }
  }, [currentPage, isDashboardOpen]);

  const handleStartLearning = () => {
    setIsDashboardOpen(true);
  };

  const handleQuizCompletion = (score: number) => {
    // Marks quiz as complete if score is passed/logged
    if (!completedPages.includes('quiz')) {
      setCompletedPages((prev) => [...prev, 'quiz']);
    }
  };

  // Determine current active page layout
  const renderPageContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <DashboardOverview
            completedPages={completedPages}
            setCurrentPage={setCurrentPage}
          />
        );
      case 'intro':
        return <PageIntroduction />;
      case 'ai-ml-dl':
        return <PageAiMldl />;
      case 'types-ml':
        return <PageTypesMl />;
      case 'supervised':
        return <PageSupervised />;
      case 'unsupervised':
        return <PageUnsupervised />;
      case 'comparison':
        return <PageComparison />;
      case 'applications':
        return <PageApplications />;
      case 'quiz':
        return <PageQuiz onQuizComplete={handleQuizCompletion} />;
      case 'summary':
        return <PageSummary />;
      case 'references':
        return <PageReferences />;
      default:
        return (
          <DashboardOverview
            completedPages={completedPages}
            setCurrentPage={setCurrentPage}
          />
        );
    }
  };

  // Dynamic Theme Gradients
  const bgGradient =
    themeVariant === 'ice'
      ? 'from-white via-[#F8FCFF] via-[#EDF7FF] to-[#D8F0FF]'
      : 'from-[#EDF7FF] via-[#D8F0FF] via-[#C8EAFF] to-[#A2D9FF]/40';

  return (
    <>
      {!isDashboardOpen ? (
        /* Landing welcome view */
        <LandingPage onStart={handleStartLearning} />
      ) : (
        /* Main Interactive Dashboard */
        <div className={`min-h-screen flex bg-gradient-to-br ${bgGradient} text-slate-800 transition-all duration-500`}>
          {/* Navigation Sidebar */}
          <Sidebar
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            completedPages={completedPages}
            isMobileOpen={isMobileSidebarOpen}
            setIsMobileOpen={setIsMobileSidebarOpen}
          />

          {/* Content panel */}
          <div className="flex-1 flex flex-col min-w-0 min-h-screen">
            {/* Top Navbar */}
            <Navbar
              completedPages={completedPages}
              onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
              themeVariant={themeVariant}
              setThemeVariant={setThemeVariant}
            />

            {/* Scrollable Page Body */}
            <main className="flex-1 overflow-y-auto px-4 sm:px-8 py-8 md:py-12 max-w-7xl w-full mx-auto pb-24 relative z-10">
              {renderPageContent()}
            </main>
          </div>
        </div>
      )}

      {/* Elegant Fixed Small Footer Credit */}
      <Footer />
    </>
  );
}
