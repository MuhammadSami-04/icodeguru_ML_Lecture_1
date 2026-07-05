import { motion } from 'motion/react';
import {
  Home,
  BookOpen,
  Bot,
  BrainCircuit,
  Layers,
  Sparkles,
  GitCompare,
  Globe,
  CheckCircle,
  HelpCircle,
  Network,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { PageId } from '../types';

interface SidebarProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  completedPages: PageId[];
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

export default function Sidebar({
  currentPage,
  setCurrentPage,
  completedPages,
  isMobileOpen,
  setIsMobileOpen,
}: SidebarProps) {
  // Navigation elements
  const menuItems = [
    { id: 'home' as PageId, label: 'Home', icon: Home, desc: 'Course Overview' },
    { id: 'intro' as PageId, label: 'Introduction', icon: BookOpen, desc: 'What & Why ML' },
    { id: 'ai-ml-dl' as PageId, label: 'AI vs ML vs DL', icon: Bot, desc: 'The Hierarchy' },
    { id: 'types-ml' as PageId, label: 'Types of ML', icon: BrainCircuit, desc: 'The Core paradigms' },
    { id: 'supervised' as PageId, label: 'Supervised Learning', icon: Layers, desc: 'Classification & Regression' },
    { id: 'unsupervised' as PageId, label: 'Unsupervised Learning', icon: Sparkles, desc: 'Clustering & Structure' },
    { id: 'quiz' as PageId, label: 'Quick Quiz', icon: HelpCircle, desc: 'Knowledge Check' },
    { id: 'summary' as PageId, label: 'Summary Map', icon: Network, desc: 'Interactive Summary' },
  ];

  const handleNavClick = (id: PageId) => {
    setCurrentPage(id);
    setIsMobileOpen(false);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-blue-100 shadow-xs">
      {/* Brand logo header */}
      <div className="p-6 border-b border-blue-50 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-blue-400 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
          <BrainCircuit className="w-5.5 h-5.5" />
        </div>
        <div>
          <h2 className="text-base font-bold text-slate-800 leading-none">ML Lecture 01</h2>
          <span className="text-[10px] text-slate-400 font-mono">Basics & Fundamentals</span>
        </div>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1 no-scrollbar">
        <p className="px-3 text-[10px] font-semibold tracking-wider text-slate-400 uppercase mb-2">Curriculum Contents</p>
        {menuItems.map((item) => {
          const isActive = currentPage === item.id;
          const isCompleted = completedPages.includes(item.id);
          const IconComponent = item.icon;

          return (
            <button
              id={`nav-item-${item.id}`}
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-blue-500 text-white shadow-md shadow-blue-500/10'
                  : 'hover:bg-blue-50/70 text-slate-600 hover:text-blue-600'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className={`p-1.5 rounded-lg shrink-0 ${isActive ? 'bg-white/20' : 'bg-slate-100 text-slate-500'}`}>
                  <IconComponent className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold truncate leading-tight">{item.label}</p>
                  <p className={`text-[9px] truncate ${isActive ? 'text-blue-100' : 'text-slate-400'}`}>{item.desc}</p>
                </div>
              </div>

              {isCompleted && !isActive && (
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 ml-1.5" />
              )}
            </button>
          );
        })}
      </div>

      {/* Author Footnote / Stats */}
      <div className="p-4 border-t border-blue-50 bg-blue-50/20">
        <div className="bg-white p-3 rounded-xl border border-blue-100/50">
          <div className="flex justify-between text-[10px] font-mono mb-1 text-slate-500">
            <span>Course Progress</span>
            <span>{Math.round((completedPages.length / menuItems.length) * 100)}%</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-blue-500 h-full transition-all duration-500"
              style={{ width: `${(completedPages.length / menuItems.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 h-screen sticky top-0 shrink-0 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer (Overlay and Menu) */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div
            id="mobile-drawer-backdrop"
            onClick={() => setIsMobileOpen(false)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity duration-300"
          />

          {/* Drawer Sheet */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-72 max-w-sm h-full flex flex-col z-10"
          >
            <div className="absolute top-4 right-[-45px] z-20">
              <button
                onClick={() => setIsMobileOpen(false)}
                className="p-2 rounded-full bg-white border border-blue-100 shadow-md text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <SidebarContent />
          </motion.div>
        </div>
      )}
    </>
  );
}
