import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Network, Bot, Cpu, Layers, Sparkles, Trophy, GitFork, ArrowRight, HelpCircle } from 'lucide-react';

export default function PageSummary() {
  const [selectedNode, setSelectedNode] = useState<string>("ai");

  const nodes = {
    ai: {
      id: "ai",
      title: "Artificial Intelligence (AI)",
      tag: "Umbrella Discipline",
      icon: Bot,
      color: "border-blue-500 bg-blue-50 text-blue-700 hover:bg-blue-100",
      description: "The supreme research field concerned with engineering computer programs that exhibit intelligent behaviors mirroring human cognition. It includes all symbolic logic systems, rule engines, as well as empirical statistical machine learners.",
      keyTakeaway: "Artificial Intelligence is the destination; Machine Learning is the vehicle we use to get there.",
      algorithms: ["Problem Solving", "Smart Rules", "Mimicking Human Mind"]
    },
    ml: {
      id: "ml",
      title: "Machine Learning (ML)",
      tag: "Data-Driven Subfield",
      icon: Cpu,
      color: "border-sky-500 bg-sky-50 text-sky-700 hover:bg-sky-100",
      description: "A specialized subset of AI where systems are not hand-coded with rigid logic rules. Instead, algorithms are fed historical rows of data and mathematically adjust internal weights to identify trends, relationships, and predictions on their own.",
      keyTakeaway: "Data + Answers ➔ Rule discovery. ML systems automate writing software.",
      algorithms: ["Data Patterns", "Self-Adjusting", "Weight Tuning"]
    },
    types: {
      id: "types",
      title: "Core Types & Paradigms",
      tag: "Architectural Split",
      icon: GitFork,
      color: "border-indigo-500 bg-indigo-50 text-indigo-700 hover:bg-indigo-100",
      description: "Depending on the structural characteristics of your datasets and the end objective of the system, machine learning splits into three distinct operational methodologies: Supervised, Unsupervised, and Reinforcement Learning.",
      keyTakeaway: "Choose your paradigm based solely on whether your data contains correct answers (labels).",
      algorithms: ["Supervised Map", "Unsupervised Group", "Reinforcement Action"]
    },
    supervised: {
      id: "supervised",
      title: "Supervised Learning",
      tag: "Labeled Target Analytics",
      icon: Layers,
      color: "border-indigo-600 bg-indigo-50 text-indigo-800 hover:bg-indigo-100",
      description: "An approach where training rows are paired with human-validated ground-truth labels. The model iterates, measuring guesses against correct answers, and locks weights when error rates drop near zero.",
      keyTakeaway: "Predicts continuous numbers (Regression) or discrete categories (Classification).",
      algorithms: ["Discrete Classification", "Fruit Sorting", "Continuous Regression", "Salary Slopes"]
    },
    unsupervised: {
      id: "unsupervised",
      title: "Unsupervised Learning",
      tag: "Self-Organizing Analytics",
      icon: Sparkles,
      color: "border-sky-600 bg-sky-50 text-sky-800 hover:bg-sky-100",
      description: "An approach where data has zero human-generated labels. The algorithm analyzes relative spatial distances, correlations, or frequency rules, grouping points together that are close.",
      keyTakeaway: "Groups rows together (Clustering), compresses dimensions, or maps frequency rules.",
      algorithms: ["Viewer Clustering", "Unlabeled Data", "Pattern Discovery", "Anomaly Alerts"]
    },
    reinforcement: {
      id: "reinforcement",
      title: "Reinforcement Learning",
      tag: "Agent Interaction Feedback",
      icon: Trophy,
      color: "border-emerald-500 bg-emerald-50 text-emerald-700 hover:bg-emerald-100",
      description: "An agent-based framework where an autonomous entity takes actions in a dynamic simulation environment. Correct steps yield positive numeric scores; errors or crashes trigger penalties.",
      keyTakeaway: "Masters complex, multi-step sequential tasks (like chess or robotics) without pre-existing datasets.",
      algorithms: ["Live Environments", "Numeric Rewards", "Trial & Error", "Autonomous Agents"]
    }
  };

  return (
    <div id="page-summary" className="space-y-12">
      {/* Page Header */}
      <div className="space-y-2">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">Chapter 09</span>
        <h2 className="text-3xl font-extrabold text-slate-800">Lecture 01 Summary Infographic</h2>
        <p className="text-sm text-slate-500 max-w-2xl">
          Interact with our concept mind map below. Click on any node in the tree hierarchy to expand high-level bullet summaries of that theoretical segment.
        </p>
      </div>

      {/* Mind Map Area */}
      <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-8">
        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Network className="w-5 h-5 text-blue-500" />
          Interactive Course Mind Map
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Mind Map Tree */}
          <div className="lg:col-span-6 flex justify-center py-6">
            <div className="relative flex flex-col items-center gap-6 w-full max-w-sm">
              {/* Node 1: AI */}
              <button
                onClick={() => setSelectedNode("ai")}
                className={`w-full py-4 px-5 rounded-2xl border-2 text-center font-bold text-sm transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 ${
                  selectedNode === "ai" ? 'shadow-md scale-105 ring-2 ring-blue-400' : ''
                } ${nodes.ai.color}`}
              >
                <Bot className="w-4.5 h-4.5" />
                <span>Artificial Intelligence (AI)</span>
              </button>

              {/* Connector line */}
              <div className="w-0.5 h-5 bg-blue-200" />

              {/* Node 2: ML */}
              <button
                onClick={() => setSelectedNode("ml")}
                className={`w-11/12 py-4 px-5 rounded-2xl border-2 text-center font-bold text-sm transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 ${
                  selectedNode === "ml" ? 'shadow-md scale-105 ring-2 ring-sky-400' : ''
                } ${nodes.ml.color}`}
              >
                <Cpu className="w-4.5 h-4.5" />
                <span>Machine Learning (ML)</span>
              </button>

              {/* Connector line */}
              <div className="w-0.5 h-5 bg-sky-200" />

              {/* Node 3: Types */}
              <button
                onClick={() => setSelectedNode("types")}
                className={`w-10/12 py-3.5 px-5 rounded-2xl border-2 text-center font-bold text-sm transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 ${
                  selectedNode === "types" ? 'shadow-md scale-105 ring-2 ring-indigo-400' : ''
                } ${nodes.types.color}`}
              >
                <GitFork className="w-4.5 h-4.5" />
                <span>The Three Paradigms</span>
              </button>

              {/* Connector split */}
              <div className="w-full flex justify-between px-8 relative">
                <div className="absolute top-0 left-12 right-12 h-0.5 bg-indigo-200" />
                <div className="w-0.5 h-5 bg-indigo-200" />
                <div className="w-0.5 h-5 bg-sky-200" />
                <div className="w-0.5 h-5 bg-emerald-200" />
              </div>

              {/* Bottom level nodes */}
              <div className="grid grid-cols-3 gap-3 w-full text-center">
                {/* Supervised */}
                <button
                  onClick={() => setSelectedNode("supervised")}
                  className={`py-3 px-2 rounded-xl border-2 font-bold text-xs transition-all duration-300 cursor-pointer flex flex-col items-center gap-1 ${
                    selectedNode === "supervised" ? 'shadow-sm scale-105 ring-1 ring-indigo-400' : ''
                  } ${nodes.supervised.color}`}
                >
                  <Layers className="w-4 h-4" />
                  <span>Supervised</span>
                </button>

                {/* Unsupervised */}
                <button
                  onClick={() => setSelectedNode("unsupervised")}
                  className={`py-3 px-2 rounded-xl border-2 font-bold text-xs transition-all duration-300 cursor-pointer flex flex-col items-center gap-1 ${
                    selectedNode === "unsupervised" ? 'shadow-sm scale-105 ring-1 ring-sky-400' : ''
                  } ${nodes.unsupervised.color}`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Unsupervised</span>
                </button>

                {/* Reinforcement */}
                <button
                  onClick={() => setSelectedNode("reinforcement")}
                  className={`py-3 px-2 rounded-xl border-2 font-bold text-xs transition-all duration-300 cursor-pointer flex flex-col items-center gap-1 ${
                    selectedNode === "reinforcement" ? 'shadow-sm scale-105 ring-1 ring-emerald-400' : ''
                  } ${nodes.reinforcement.color}`}
                >
                  <Trophy className="w-4 h-4" />
                  <span>Reinforce</span>
                </button>
              </div>

            </div>
          </div>

          {/* Node Summary Side Panel */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-5 bg-slate-50 border rounded-2xl p-6 sm:p-8"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold text-blue-600 bg-blue-100/60 px-2.5 py-0.5 rounded-full border uppercase">
                    {nodes[selectedNode as keyof typeof nodes].tag}
                  </span>
                  <h4 className="text-lg sm:text-xl font-extrabold text-slate-800 mt-2">
                    {nodes[selectedNode as keyof typeof nodes].title}
                  </h4>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {nodes[selectedNode as keyof typeof nodes].description}
                </p>

                {/* Highlight summary card */}
                <div className="p-4 bg-white rounded-xl border border-blue-50 space-y-1.5 shadow-2xs">
                  <p className="text-[9px] font-mono font-bold text-blue-500 uppercase">Core Principle</p>
                  <p className="text-xs font-semibold text-slate-700 leading-relaxed">
                    💡 {nodes[selectedNode as keyof typeof nodes].keyTakeaway}
                  </p>
                </div>

                {/* Core Algorithms */}
                <div className="space-y-2">
                  <p className="text-[10px] font-mono font-bold text-slate-400 uppercase">Key Algorithms/Concepts</p>
                  <div className="flex flex-wrap gap-2">
                    {nodes[selectedNode as keyof typeof nodes].algorithms.map((alg, idx) => (
                      <span key={idx} className="px-3 py-1 bg-white border rounded-lg text-xs font-medium text-slate-600">
                        ⚙️ {alg}
                      </span>
                    ))}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
