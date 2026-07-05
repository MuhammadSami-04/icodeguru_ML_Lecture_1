import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Cpu, Sparkles, CircleDot } from 'lucide-react';

export default function PageAiMldl() {
  const [selectedLevel, setSelectedLevel] = useState<'ai' | 'ml' | 'dl'>('ai');

  const levels = {
    ai: {
      title: "Artificial Intelligence (AI)",
      icon: Bot,
      color: "from-blue-600 to-indigo-600",
      def: "The grand vision of building smart machines that mimic human cognitive reasoning and behaviors.",
      why: "It automates tasks that previously required human brains, operating efficiently 24/7.",
      example: "Rigid chess programs or virtual schedulers.",
      illustration: "Grand Umbrella",
      illustrationDesc: "AI is the wide outer bubble containing all smart technologies."
    },
    ml: {
      title: "Machine Learning (ML)",
      icon: Cpu,
      color: "from-blue-500 to-sky-500",
      def: "A subset of AI where machines analyze datasets to discover rules automatically, instead of being hand-coded.",
      why: "It saves developers from writing millions of complicated manual programming rules.",
      example: "Predicting house values from size and neighborhood tables.",
      illustration: "Learning Sandbox",
      illustrationDesc: "ML is the middle bubble focused entirely on learning from data."
    },
    dl: {
      title: "Deep Learning (DL)",
      icon: Sparkles,
      color: "from-sky-400 to-blue-400",
      def: "A subfield of ML that uses multi-layered artificial neural networks modeled loosely after the human brain.",
      why: "It achieves incredible accuracy on raw, unstructured files like images and audio.",
      example: "Self-driving cars identifying pedestrians in video frames.",
      illustration: "Neural Layer Network",
      illustrationDesc: "DL is the inner core designed specifically for complex neural layers."
    }
  };

  const current = levels[selectedLevel];
  const IconComponent = current.icon;

  return (
    <div id="page-ai-ml-dl-container" className="space-y-8 max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="space-y-2 text-center sm:text-left">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
          Chapter 02
        </span>
        <h2 className="text-3xl font-extrabold text-slate-800">AI vs. ML vs. DL: Nesting the Layers</h2>
        <p className="text-sm text-slate-500">
          These are not competing concepts! They are nested layers. Let's interact with the diagram to see how they fit.
        </p>
      </div>

      {/* Circle Hierarchy Diagram and Text Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center glass-card rounded-2xl p-6 sm:p-8 border border-blue-100/60 shadow-xs">
        {/* Interactive Circles illustration (Col 5) */}
        <div className="md:col-span-5 flex justify-center py-4">
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full flex items-center justify-center bg-blue-50/50 border border-blue-200/50">
            {/* AI Circle */}
            <button
              onClick={() => setSelectedLevel('ai')}
              className={`absolute w-full h-full rounded-full border-2 transition-all duration-300 cursor-pointer flex items-start justify-center pt-3 font-mono font-bold text-[9px] ${
                selectedLevel === 'ai'
                  ? 'border-blue-500 bg-blue-500/10 text-blue-700 font-extrabold scale-102'
                  : 'border-blue-200/40 text-slate-400 hover:border-blue-300'
              }`}
            >
              1. ARTIFICIAL INTELLIGENCE (AI)
            </button>

            {/* ML Circle */}
            <button
              onClick={() => setSelectedLevel('ml')}
              className={`absolute w-[70%] h-[70%] rounded-full border-2 transition-all duration-300 cursor-pointer flex items-start justify-center pt-3 font-mono font-bold text-[9px] ${
                selectedLevel === 'ml'
                  ? 'border-sky-500 bg-sky-500/15 text-sky-700 font-extrabold scale-102'
                  : 'border-sky-200/40 text-slate-400 hover:border-sky-300'
              }`}
              style={{ zIndex: 10 }}
            >
              2. MACHINE LEARNING (ML)
            </button>

            {/* DL Circle */}
            <button
              onClick={() => setSelectedLevel('dl')}
              className={`absolute w-[40%] h-[40%] rounded-full border-2 transition-all duration-300 cursor-pointer flex items-center justify-center p-2 text-center font-mono font-bold text-[8px] ${
                selectedLevel === 'dl'
                  ? 'border-indigo-500 bg-indigo-500/20 text-indigo-800 font-extrabold scale-102'
                  : 'border-indigo-100 text-slate-400 hover:border-indigo-300'
              }`}
              style={{ zIndex: 20 }}
            >
              3. DEEP LEARNING
            </button>
          </div>
        </div>

        {/* Level Details Panel (Col 7) */}
        <div className="md:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedLevel}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2.5">
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-tr ${current.color} flex items-center justify-center text-white`}>
                  <IconComponent className="w-4.5 h-4.5" />
                </div>
                <h4 className="text-base sm:text-lg font-bold text-slate-800">
                  {current.title}
                </h4>
              </div>

              {/* Definition */}
              <div className="space-y-0.5">
                <span className="text-[9px] font-mono font-bold text-blue-500 uppercase">Definition</span>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  {current.def}
                </p>
              </div>

              {/* Why Important */}
              <div className="space-y-0.5">
                <span className="text-[9px] font-mono font-bold text-indigo-500 uppercase">Why Important</span>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {current.why}
                </p>
              </div>

              {/* Real Example */}
              <div className="p-3 bg-blue-50/40 rounded-xl border border-blue-100/20 text-xs text-slate-600">
                🚀 <strong>Example:</strong> {current.example}
              </div>

              {/* Illustration details */}
              <div className="flex items-center gap-2 text-[11px] text-slate-400 font-mono">
                <CircleDot className="w-3.5 h-3.5 text-blue-400" />
                <span>{current.illustration}: {current.illustrationDesc}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Simplified Comparison Table */}
      <div className="glass-card rounded-2xl p-6 border border-blue-100/60 space-y-4">
        <div>
          <h3 className="text-lg font-bold text-slate-800">Direct Comparison</h3>
          <p className="text-xs text-slate-400">See how they differ in three simple features.</p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-blue-50">
          <table className="w-full text-left text-xs">
            <thead className="bg-blue-50/50 text-slate-700 uppercase font-mono text-[9px] tracking-wider border-b border-blue-100">
              <tr>
                <th className="px-4 py-2.5 font-bold text-blue-700">Feature</th>
                <th className="px-4 py-2.5">Artificial Intelligence (AI)</th>
                <th className="px-4 py-2.5">Machine Learning (ML)</th>
                <th className="px-4 py-2.5">Deep Learning (DL)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              <tr>
                <td className="px-4 py-3 font-bold bg-blue-50/10">Core Rule Set</td>
                <td className="px-4 py-3">Coded by human developers</td>
                <td className="px-4 py-3">Learned from database tables</td>
                <td className="px-4 py-3">Discovered by neural networks</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-bold bg-blue-50/10">Data Volume</td>
                <td className="px-4 py-3">Can operate with zero data</td>
                <td className="px-4 py-3">Thousands of structured rows</td>
                <td className="px-4 py-3">Millions of raw objects (images)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-bold bg-blue-50/10">Hardware Needed</td>
                <td className="px-4 py-3">Standard low-power computer</td>
                <td className="px-4 py-3">Average modern laptop</td>
                <td className="px-4 py-3">High-performance GPU servers</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
