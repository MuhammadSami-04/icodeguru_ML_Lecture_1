import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Cpu, HelpCircle, ArrowRight, Sparkles } from 'lucide-react';

export default function PageIntroduction() {
  const [activeTab, setActiveTab] = useState<'ai' | 'ml' | 'need'>('ai');

  const topics = {
    ai: {
      title: "What is Artificial Intelligence?",
      icon: Brain,
      color: "from-blue-600 to-indigo-600",
      def: "Artificial Intelligence (AI) is the science of training computers to mimic human smarts, reasoning, and decision-making.",
      why: "It automates complex cognitive tasks, making systems independent and efficient.",
      example: "Voice assistants like Siri understanding your spoken commands.",
      visualTitle: "Human Brain vs. AI Logic",
      visualText: "A human thinks, learns, and acts. AI uses rules and data to simulate this behavior."
    },
    ml: {
      title: "What is Machine Learning?",
      icon: Cpu,
      color: "from-blue-500 to-sky-500",
      def: "Machine Learning (ML) is a subset of AI where computers learn patterns directly from data instead of being hand-coded.",
      why: "It enables systems to adapt and improve automatically from experience.",
      example: "Email filters learning to block spam based on past examples.",
      visualTitle: "Traditional Coding vs. ML Learning",
      visualText: "Old Way: Data + Rules = Answers. ML Way: Data + Answers = Rules (Learning)."
    },
    need: {
      title: "Why do we need Machine Learning?",
      icon: HelpCircle,
      color: "from-sky-400 to-blue-400",
      def: "Traditional coding fails when tasks are too complex to write manual rules for, or when situations change dynamically.",
      why: "It solves real-world unpredictability and powers custom personalization.",
      example: "Netflix recommending movies based on your watch history.",
      visualTitle: "Static Programs vs. Adaptive ML",
      visualText: "Static programs freeze on new cases. ML models learn and evolve with new data."
    }
  };

  const current = topics[activeTab];
  const IconComponent = current.icon;

  return (
    <div id="page-introduction-container" className="space-y-8 max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="space-y-2 text-center sm:text-left">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
          Chapter 01
        </span>
        <h2 className="text-3xl font-extrabold text-slate-800">Introduction to Machine Learning</h2>
        <p className="text-sm text-slate-500">
          Let's explore the core definitions of intelligent machines with interactive examples.
        </p>
      </div>

      {/* Interactive Tabs Menu */}
      <div className="grid grid-cols-3 gap-2 p-1.5 bg-blue-50/50 rounded-2xl border border-blue-100/30">
        {(Object.keys(topics) as Array<keyof typeof topics>).map((tab) => {
          const TabIcon = topics[tab].icon;
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3 px-4 rounded-xl text-center sm:text-left transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'bg-blue-500 text-white shadow-md shadow-blue-500/10'
                  : 'hover:bg-blue-50/50 text-slate-600'
              }`}
            >
              <TabIcon className="w-4 h-4 shrink-0" />
              <span className="text-xs sm:text-sm font-bold truncate">
                {tab === 'ai' ? 'What is AI?' : tab === 'ml' ? 'What is ML?' : 'Why ML?'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Concept Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className="glass-card rounded-2xl p-6 sm:p-8 space-y-6 border border-blue-100/60 shadow-xs"
        >
          {/* Header */}
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${current.color} flex items-center justify-center text-white`}>
              <IconComponent className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-800">{current.title}</h3>
          </div>

          {/* Grid Layout of Definition, Importance, Example */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="space-y-4">
              {/* Definition */}
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold text-blue-500 uppercase tracking-wider">Definition</span>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  {current.def}
                </p>
              </div>

              {/* Importance */}
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold text-indigo-500 uppercase tracking-wider">Why It Matters</span>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {current.why}
                </p>
              </div>

              {/* Real-Life Example */}
              <div className="p-3.5 bg-blue-50/50 border border-blue-100/30 rounded-xl">
                <span className="text-[10px] font-mono font-bold text-blue-600 uppercase tracking-wider block mb-1">Real-Life Example</span>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  💡 {current.example}
                </p>
              </div>
            </div>

            {/* Illustration / Interactive Animation Area */}
            <div className="p-5 bg-white/70 rounded-xl border border-slate-100 space-y-4">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">Visual Illustration</span>
              <div className="h-32 bg-gradient-to-br from-blue-50/50 to-indigo-50/50 rounded-lg flex flex-col items-center justify-center p-4 text-center border border-blue-50/40 relative overflow-hidden">
                <Sparkles className="w-5 h-5 text-blue-500 animate-pulse mb-2" />
                <h4 className="text-xs font-bold text-slate-800 mb-1">{current.visualTitle}</h4>
                <p className="text-[11px] text-slate-500 leading-normal max-w-xs">{current.visualText}</p>
              </div>

              {/* Quick Interactive Check */}
              <div className="text-center">
                <p className="text-[10px] text-slate-400 font-mono mb-2">Interactive Preview</p>
                <div className="inline-flex items-center gap-1.5 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100 text-xs text-blue-700 font-bold">
                  <span>Explore Level</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
