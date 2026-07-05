import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, Sparkles, Trophy, ChevronDown, HelpCircle } from 'lucide-react';

export default function PageComparison() {
  const [expandedRow, setExpandedRow] = useState<string | null>("goal");

  const comparisons = [
    {
      id: "goal",
      feature: "Primary Goal",
      supervised: "Predict specific categories or exact numbers.",
      unsupervised: "Group raw items based on similarities.",
      reinforcement: "Learn a sequence of actions through scores.",
      details: "Supervised models predict outcomes for new files. Unsupervised models discover custom groupings. Reinforcement agents optimize movements over time."
    },
    {
      id: "teacher",
      feature: "Teacher / Supervisor",
      supervised: "Yes! Guided by human-labeled correct answers.",
      unsupervised: "No! Left to explore raw inputs on its own.",
      reinforcement: "No! Relies on numeric score rewards or penalties.",
      details: "Labeled data acts like an answer sheet. Unsupervised learning has no answer sheet. Reinforcement learning relies on scoring points (+10 for success, -10 for crashing)."
    },
    {
      id: "analogy",
      feature: "Friendly Analogy",
      supervised: "Studying flashcards with answers on the back.",
      unsupervised: "Sorting a messy bucket of buttons into color piles.",
      reinforcement: "Learning to ride a bicycle through trial and falls.",
      details: "Flashcards provide direct corrections (Supervised). Sorting buttons relies purely on visual color patterns (Unsupervised). Riding a bike teaches balance via live experience (Reinforcement)."
    },
    {
      id: "example",
      feature: "Real-Life Example",
      supervised: "Sorting spam emails into separate folders.",
      unsupervised: "Grouping Netflix accounts into viewer clusters.",
      reinforcement: "Training robotic arms to pick up physical packages.",
      details: "Spam folders use human-guided historical classifications. Netflix clusters are created by grouping similar watch profiles. Robotics uses trial and error."
    }
  ];

  return (
    <div id="page-comparison-container" className="space-y-8 max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="space-y-2 text-center sm:text-left">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
          Chapter 06
        </span>
        <h2 className="text-3xl font-extrabold text-slate-800 font-display">Side-by-Side Paradigm Comparison</h2>
        <p className="text-sm text-slate-500">
          Compare the three families side-by-side. Click on any row to expand a simple conceptual explanation.
        </p>
      </div>

      {/* Grid Comparison Card */}
      <div className="glass-card rounded-2xl p-6 border border-blue-100/60 shadow-xs space-y-4">
        {/* Horizontal Header (Only visible on desktop/tablet) */}
        <div className="hidden md:grid grid-cols-12 gap-4 pb-3 border-b border-blue-100 text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">
          <div className="col-span-3 text-blue-600">Feature Segment</div>
          <div className="col-span-3 flex items-center gap-1">
            <Layers className="w-3.5 h-3.5" /> Supervised
          </div>
          <div className="col-span-3 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Unsupervised
          </div>
          <div className="col-span-3 flex items-center gap-1">
            <Trophy className="w-3.5 h-3.5" /> Reinforcement
          </div>
        </div>

        {/* Dynamic Accordion Rows */}
        <div className="space-y-3">
          {comparisons.map((row) => {
            const isOpen = expandedRow === row.id;
            return (
              <div
                key={row.id}
                className={`border rounded-xl transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'border-blue-400 bg-blue-50/10'
                    : 'border-slate-100 bg-white/40 hover:border-blue-200'
                }`}
              >
                {/* Row Header / Trigger */}
                <button
                  onClick={() => setExpandedRow(isOpen ? null : row.id)}
                  className="w-full p-4 text-left grid grid-cols-1 md:grid-cols-12 gap-3 items-center cursor-pointer"
                >
                  {/* Feature title */}
                  <div className="col-span-12 md:col-span-3 flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-bold text-slate-800">{row.feature}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 md:hidden ${isOpen ? 'rotate-180' : ''}`} />
                  </div>

                  {/* Supervised Column */}
                  <div className="col-span-12 md:col-span-3 text-xs text-slate-600 md:border-l md:border-slate-100 md:pl-4">
                    <span className="md:hidden font-bold text-blue-500 mr-1">[Supervised]:</span> {row.supervised}
                  </div>

                  {/* Unsupervised Column */}
                  <div className="col-span-12 md:col-span-3 text-xs text-slate-600 md:border-l md:border-slate-100 md:pl-4">
                    <span className="md:hidden font-bold text-sky-500 mr-1">[Unsupervised]:</span> {row.unsupervised}
                  </div>

                  {/* Reinforcement Column */}
                  <div className="col-span-12 md:col-span-3 flex items-center justify-between text-xs text-slate-600 md:border-l md:border-slate-100 md:pl-4">
                    <div>
                      <span className="md:hidden font-bold text-emerald-500 mr-1">[Reinforcement]:</span> {row.reinforcement}
                    </div>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 hidden md:block ${isOpen ? 'rotate-180' : ''}`} />
                  </div>
                </button>

                {/* Expanded Details Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-4 pb-4 pt-1 border-t border-blue-100/40 text-xs text-slate-500 bg-white/50">
                        <div className="flex gap-2 p-3 bg-blue-50/50 rounded-lg border border-blue-100/30">
                          <HelpCircle className="w-4.5 h-4.5 text-blue-500 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-bold text-blue-800 font-mono text-[9px] uppercase mb-1">Concept Summary</p>
                            <p className="leading-relaxed">{row.details}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
