import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, Sparkles, Trophy, ArrowRight, HelpCircle } from 'lucide-react';

export default function PageTypesMl() {
  const [selectedType, setSelectedType] = useState<'supervised' | 'unsupervised' | 'reinforcement'>('supervised');

  const types = {
    supervised: {
      title: "Supervised Learning",
      tagline: "Learning with a teacher",
      icon: Layers,
      color: "from-blue-600 to-indigo-600",
      def: "A learning paradigm where the model trains on labeled datasets, meaning each input is already paired with its correct output answer.",
      why: "It allows the machine to verify its guesses and adjust itself to achieve high accuracy.",
      example: "A spam filter trained on emails tagged by humans as 'spam' or 'inbox'.",
      flow: "Labeled Inputs ➔ Guided Training ➔ High-Precision Predictions"
    },
    unsupervised: {
      title: "Unsupervised Learning",
      tagline: "Finding hidden order on its own",
      icon: Sparkles,
      color: "from-sky-500 to-blue-500",
      def: "A paradigm where the model trains on raw, completely unlabeled data and must discover structures and groupings entirely on its own.",
      why: "It saves massive human data-labeling costs and reveals hidden patterns humans might miss.",
      example: "Netflix grouping viewers into custom taste clusters based on watch history.",
      flow: "Raw Unlabeled Data ➔ Geometric Clustered Groupings ➔ Hidden Patterns Revealed"
    },
    reinforcement: {
      title: "Reinforcement Learning",
      tagline: "Learning from trial, error, and reward",
      icon: Trophy,
      color: "from-emerald-500 to-teal-500",
      def: "An action-based framework where an autonomous agent learns by interacting with a live environment to maximize a numeric reward.",
      why: "It requires zero pre-existing data, allowing machines to master complex multi-step real-world tasks.",
      example: "Training a virtual robot to walk by rewarding distance and penalizing falls.",
      flow: "Agent Action ➔ Environment Feedback ➔ Numeric Reward/Penalty ➔ Learned Skill"
    }
  };

  const current = types[selectedType];
  const IconComponent = current.icon;

  return (
    <div id="page-types-ml-container" className="space-y-8 max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="space-y-2 text-center sm:text-left">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
          Chapter 03
        </span>
        <h2 className="text-3xl font-extrabold text-slate-800">The Three Types of Machine Learning</h2>
        <p className="text-sm text-slate-500">
          Machine Learning is split into three main families based on what data you have and what you want to achieve.
        </p>
      </div>

      {/* Flowchart / Interactive diagram showing the three types */}
      <div className="glass-card rounded-2xl p-6 border border-blue-100/60 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-700 uppercase font-mono tracking-wider flex items-center gap-1">
          <HelpCircle className="w-4.5 h-4.5 text-blue-500" />
          Interactive Paradigm Flowchart: Click a type below
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          {(Object.keys(types) as Array<keyof typeof types>).map((typeKey) => {
            const type = types[typeKey];
            const TypeIcon = type.icon;
            const isActive = selectedType === typeKey;

            return (
              <button
                key={typeKey}
                onClick={() => setSelectedType(typeKey)}
                className={`p-4 rounded-xl border text-left flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'border-blue-400 bg-blue-50/20 shadow-md shadow-blue-500/5'
                    : 'border-slate-100 bg-white/40 hover:border-blue-100'
                }`}
              >
                <div className="space-y-2">
                  <div className={`w-9 h-9 rounded-lg bg-gradient-to-tr ${type.color} flex items-center justify-center text-white shadow-xs`}>
                    <TypeIcon className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 leading-tight">{type.title}</h4>
                    <span className="text-[10px] font-medium text-slate-400 font-mono">{type.tagline}</span>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-1 text-[10px] text-blue-500 font-mono font-bold">
                  <span>Explore details</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Paradigm Content Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedType}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.2 }}
          className="glass-card rounded-2xl p-6 sm:p-8 space-y-6 border border-blue-100/60 shadow-xs"
        >
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${current.color} flex items-center justify-center text-white shadow-xs`}>
              <IconComponent className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-800 leading-tight">{current.title}</h3>
              <p className="text-xs text-blue-500 font-mono tracking-wider">{current.tagline}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="space-y-4">
              {/* Definition */}
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold text-blue-500 uppercase tracking-wider">Definition</span>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  {current.def}
                </p>
              </div>

              {/* Why Important */}
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold text-indigo-500 uppercase tracking-wider">Why Important</span>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {current.why}
                </p>
              </div>

              {/* Real Example */}
              <div className="p-3 bg-blue-50/40 border border-blue-100/20 rounded-xl">
                <span className="text-[10px] font-mono font-bold text-blue-600 uppercase tracking-wider block mb-1">Real-Life Example</span>
                <p className="text-xs text-slate-600 font-medium">
                  💡 {current.example}
                </p>
              </div>
            </div>

            {/* Workflow illustration */}
            <div className="p-5 bg-white/70 rounded-xl border border-slate-100 space-y-4">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">Process Flow Pipeline</span>
              <div className="p-4 bg-gradient-to-br from-blue-50/40 to-indigo-50/40 rounded-xl border border-blue-50/30 text-center">
                <p className="text-xs font-bold text-blue-800 font-mono leading-relaxed break-words">
                  {current.flow}
                </p>
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed text-center font-medium">
                The standard sequence showing how this learning paradigm operates under the hood.
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
