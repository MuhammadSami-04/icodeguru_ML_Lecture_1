import { PageId } from '../types';
import { Play, CheckCircle, BrainCircuit, Layers, HelpCircle, Award, Sparkles, BookOpen } from 'lucide-react';

interface DashboardOverviewProps {
  completedPages: PageId[];
  setCurrentPage: (page: PageId) => void;
}

export default function DashboardOverview({
  completedPages,
  setCurrentPage,
}: DashboardOverviewProps) {
  
  const syllabus = [
    { id: 'intro' as PageId, title: "01. What & Why ML", icon: BookOpen, desc: "Explore AI vs. ML definitions and core real-world motivations." },
    { id: 'ai-ml-dl' as PageId, title: "02. AI vs. ML vs. DL", icon: BrainCircuit, desc: "Analyze the nested hierarchy of modern smart systems." },
    { id: 'types-ml' as PageId, title: "03. The Three Paradigms", icon: Layers, desc: "Deep-dive into Supervised, Unsupervised, and Reinforcement models." },
    { id: 'supervised' as PageId, title: "04. Supervised Learning", icon: Layers, desc: "Understand classification vs. regression with simple fruit and salary examples." },
    { id: 'unsupervised' as PageId, title: "05. Unsupervised Learning", icon: Sparkles, desc: "Explore clustering and pattern discovery with visual sandboxes." },
    { id: 'comparison' as PageId, title: "06. Compare Paradigms", icon: Play, desc: "Compare features, goals, and analogies side-by-side." },
    { id: 'quiz' as PageId, title: "07. Knowledge Quiz", icon: HelpCircle, desc: "Validate your learning with a quick interactive quiz." }
  ];

  return (
    <div id="dashboard-overview" className="space-y-12 animate-fade-in">
      {/* Hero Welcome banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500 to-blue-600 text-white p-8 sm:p-12 shadow-xl border border-blue-500/20">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <BrainCircuit className="w-64 h-64 text-white" />
        </div>

        <div className="max-w-xl space-y-6 relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-white/20 border border-white/10 px-3 py-1 rounded-full text-xs font-semibold">
            <span>Lecture Series 01</span>
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Master the Fundamentals of Machine Learning
            </h2>
            <p className="text-blue-100 text-xs sm:text-sm leading-relaxed">
              Welcome to Lecture 01 of our Machine Learning series. Navigate through interactive definitions, compare paradigms side-by-side, and complete the quick knowledge quiz.
            </p>
          </div>

          {/* Quick Start button */}
          <button
            onClick={() => setCurrentPage('intro')}
            className="px-6 py-3.5 rounded-2xl bg-white text-blue-700 hover:bg-blue-50 font-bold text-xs sm:text-sm shadow-md transition-all duration-200 cursor-pointer flex items-center gap-2"
          >
            <span>Begin Learning Path</span>
            <Play className="w-4 h-4 fill-current" />
          </button>
        </div>
      </div>

      {/* Course Stats Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="glass-card rounded-2xl p-5 border-blue-100/40 text-center space-y-1">
          <p className="text-2xl font-extrabold text-blue-600 font-mono">11</p>
          <p className="text-xs font-bold text-slate-800">Total Course Topics</p>
          <p className="text-[10px] text-slate-400">Timelines, algorithms, comparison & labs</p>
        </div>

        <div className="glass-card rounded-2xl p-5 border-blue-100/40 text-center space-y-1">
          <p className="text-2xl font-extrabold text-indigo-600 font-mono">{completedPages.length}</p>
          <p className="text-xs font-bold text-slate-800">Chapters Completed</p>
          <p className="text-[10px] text-slate-400">Keep reading to fill your progress meter</p>
        </div>

        <div className="glass-card rounded-2xl p-5 border-blue-100/40 text-center space-y-1">
          <p className="text-2xl font-extrabold text-emerald-600 font-mono">15</p>
          <p className="text-xs font-bold text-slate-800">Quiz Questions</p>
          <p className="text-[10px] text-slate-400">Earn a certificate by scoring over 80%</p>
        </div>
      </div>

      {/* Course Syllabus outline */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-slate-800">Lecture Syllabus Agenda</h3>
        <p className="text-xs text-slate-400">Jump directly to any segment by clicking its shortcut block below.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {syllabus.map((item) => {
            const ItemIcon = item.icon;
            const isCompleted = completedPages.includes(item.id);

            return (
              <button
                id={`syllabus-jump-${item.id}`}
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className="text-left p-5 rounded-2xl border border-slate-100 hover:border-blue-300 bg-white/60 hover:bg-white hover:shadow-xs transition-all duration-200 cursor-pointer flex justify-between items-start gap-4 group"
              >
                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  {isCompleted ? (
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                  ) : (
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all duration-200">
                      <ItemIcon className="w-4.5 h-4.5" />
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
