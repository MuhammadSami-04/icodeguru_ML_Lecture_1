import { useState } from 'react';
import { Menu, Maximize2, Minimize2, Sun, Sparkles } from 'lucide-react';
import { PageId } from '../types';

interface NavbarProps {
  completedPages: PageId[];
  onOpenMobileSidebar: () => void;
  themeVariant: 'ice' | 'breeze';
  setThemeVariant: (v: 'ice' | 'breeze') => void;
}

export default function Navbar({
  completedPages,
  onOpenMobileSidebar,
  themeVariant,
  setThemeVariant,
}: NavbarProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Compute percentage progress. Max is 11 including Home & all pages
  const totalSteps = 11;
  const progressPercent = Math.round((completedPages.length / totalSteps) * 100);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch((err) => {
        console.warn(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      });
    }
  };

  const handleThemeToggle = () => {
    // Shifts between Ice (ultra clean crisp blue-white) and Breeze (accented deep mist blue)
    setThemeVariant(themeVariant === 'ice' ? 'breeze' : 'ice');
  };

  return (
    <header id="top-navbar" className="sticky top-0 z-40 w-full bg-white/70 backdrop-blur-md border-b border-blue-100/50 px-4 sm:px-6 py-3.5 flex flex-col gap-2">
      <div className="flex items-center justify-between w-full">
        {/* Left Side: Mobile Menu Trigger + Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileSidebar}
            className="p-1.5 rounded-lg hover:bg-blue-50 text-slate-600 lg:hidden cursor-pointer"
            title="Open Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
            <span className="text-xs sm:text-sm font-bold font-mono text-blue-600">Lecture 01</span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <h1 className="text-sm sm:text-base font-extrabold text-slate-800 tracking-tight">
              Machine Learning Basics
            </h1>
          </div>
        </div>

        {/* Right Side: Interactive Controls */}
        <div className="flex items-center gap-2.5">
          {/* Theme Shift Button */}
          <button
            onClick={handleThemeToggle}
            className="p-2 rounded-xl border border-blue-100 bg-white hover:bg-blue-50 text-slate-600 hover:text-blue-600 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
            title="Toggle Ambient Gradients"
          >
            {themeVariant === 'ice' ? (
              <>
                <Sun className="w-4 h-4 text-amber-500" />
                <span className="hidden md:inline">Crystal Mode</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-blue-500" />
                <span className="hidden md:inline">Breeze Mode</span>
              </>
            )}
          </button>

          {/* Fullscreen Button */}
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-xl border border-blue-100 bg-white hover:bg-blue-50 text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Progress Bar Container */}
      <div className="w-full flex items-center gap-3 mt-1 text-xs">
        <span className="text-[10px] font-bold font-mono text-slate-400 shrink-0 uppercase">Progress</span>
        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden relative">
          <div
            className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full transition-all duration-500"
            style={{ width: `${Math.max(progressPercent, 4)}%` }}
          />
        </div>
        <span className="font-semibold text-blue-600 font-mono text-[10px] sm:text-xs shrink-0">{progressPercent}%</span>
      </div>
    </header>
  );
}
