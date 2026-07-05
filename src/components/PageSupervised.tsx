import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, HelpCircle, Binary, LineChart, Check } from 'lucide-react';

export default function PageSupervised() {
  const [activeBranch, setActiveBranch] = useState<'classification' | 'regression'>('classification');

  const content = {
    overview: {
      title: "What is Supervised Learning?",
      def: "Supervised Learning is a type of machine learning where the model is trained on historic datasets that contain both features (inputs) and the correct answers (labels).",
      whySupervised: "It is called 'supervised' because the labeled training dataset acts like a teacher/supervisor correcting the model's guesses during its learning process.",
      example: "An email program learning to detect spam based on past emails labeled by users as 'Spam' or 'Inbox'."
    },
    classification: {
      title: "Classification (Discrete Outcomes)",
      def: "Classification is the task of predicting a separate category, class, or label. The output is a choice between specific, distinct groups.",
      example: "Fruit sorting: Categorizing fruit as either an 'Apple' or 'Orange' based on its color and size features.",
      visualTitle: "Interactive Fruit Sorter Simulation",
      visualDesc: "A model draws a boundary line separating Red Apples from Orange Oranges."
    },
    regression: {
      title: "Regression (Continuous Outcomes)",
      def: "Regression is the task of predicting a continuous numerical value. The output is a specific number rather than a category.",
      example: "Salary forecasting: Predicting a person's exact annual salary based on their years of education.",
      visualTitle: "Interactive Salary slope Simulation",
      visualDesc: "A model draws a straight best-fit line tracking how salary increases with years of school."
    }
  };

  return (
    <div id="page-supervised-container" className="space-y-8 max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="space-y-2 text-center sm:text-left">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
          Chapter 04
        </span>
        <h2 className="text-3xl font-extrabold text-slate-800 font-display">Supervised Learning: The Guided Way</h2>
        <p className="text-sm text-slate-500">
          Learn how systems use human-guided data to predict categories and numbers.
        </p>
      </div>

      {/* Core Concept: Definition & Why Supervised */}
      <div className="glass-card rounded-2xl p-6 sm:p-8 border border-blue-100/60 shadow-xs grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-xs">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">{content.overview.title}</h3>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold text-blue-500 uppercase">Definition</span>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              {content.overview.def}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold text-indigo-500 uppercase">Why is it called "Supervised"?</span>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              💡 {content.overview.whySupervised}
            </p>
          </div>
        </div>

        {/* Real-Life Example illustration */}
        <div className="p-5 bg-blue-50/40 rounded-xl border border-blue-100/20 space-y-3">
          <span className="text-[10px] font-mono font-bold text-blue-500 uppercase block">Supervisor/Teacher Analogy</span>
          <p className="text-xs text-slate-600 leading-relaxed">
            Just like a parent points to a ball and says "That's a ball", we tag files with "Spam" or "Not Spam" so the model knows the true correct answer.
          </p>
          <div className="p-3 bg-white/70 rounded-lg border border-blue-100/30 text-xs text-slate-500 font-medium">
            📂 <strong>Labeled Example:</strong> {content.overview.example}
          </div>
        </div>
      </div>

      {/* Interactive Tabs for the Two Branches: Classification & Regression */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">The Two Core Branches</p>
          <div className="flex gap-1.5 p-1 bg-blue-50/50 rounded-xl border border-blue-100/30">
            <button
              onClick={() => setActiveBranch('classification')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                activeBranch === 'classification'
                  ? 'bg-blue-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              Classification
            </button>
            <button
              onClick={() => setActiveBranch('regression')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                activeBranch === 'regression'
                  ? 'bg-blue-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              Regression
            </button>
          </div>
        </div>

        {/* Selected Branch Details Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBranch}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="glass-card rounded-2xl p-6 sm:p-8 border border-blue-100/60 shadow-xs grid grid-cols-1 md:grid-cols-2 gap-6 items-center"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div className={`w-9 h-9 rounded-lg bg-blue-500 text-white flex items-center justify-center`}>
                  {activeBranch === 'classification' ? <Binary className="w-5 h-5" /> : <LineChart className="w-5 h-5" />}
                </div>
                <h3 className="text-lg font-bold text-slate-800">{content[activeBranch].title}</h3>
              </div>

              {/* Definition */}
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold text-blue-500 uppercase">Core Task</span>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  {content[activeBranch].def}
                </p>
              </div>

              {/* Example */}
              <div className="p-3.5 bg-blue-50/40 rounded-xl border border-blue-100/20">
                <span className="text-[10px] font-mono font-bold text-indigo-500 uppercase block mb-1">Simple Real-Life Example</span>
                <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                  📌 {content[activeBranch].example}
                </p>
              </div>
            </div>

            {/* Visual simulation diagram area */}
            <div className="p-5 bg-white/70 rounded-xl border border-slate-100 space-y-4">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">Visual Model Concept</span>
              <div className="h-32 bg-slate-50 rounded-xl border border-slate-200/50 flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
                {activeBranch === 'classification' ? (
                  /* Classification Visualizer: Separator */
                  <div className="space-y-2 w-full">
                    <div className="flex justify-center gap-4 text-xs font-mono font-bold">
                      <span className="text-red-500">🔴 Apples (Left)</span>
                      <span className="text-blue-500">🔵 Oranges (Right)</span>
                    </div>
                    <div className="h-1 w-2/3 bg-slate-300 mx-auto rounded-full relative">
                      <div className="absolute top-[-4px] left-1/2 w-3 h-3 bg-blue-500 rounded-full border border-white" />
                    </div>
                    <p className="text-[10px] text-slate-400 font-mono">Boundary separates colors</p>
                  </div>
                ) : (
                  /* Regression Visualizer: Slope Line */
                  <div className="space-y-2 w-full">
                    <div className="flex justify-center gap-2 text-xs font-mono font-bold">
                      <span className="text-indigo-600">Slope Line Tracking Data Points</span>
                    </div>
                    <div className="h-10 w-2/3 border-b-2 border-l-2 border-slate-200 mx-auto relative">
                      <div className="absolute bottom-0 left-0 w-full h-full bg-linear-to-tr from-transparent to-blue-100/30" />
                      <div className="absolute bottom-1 left-2 w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                      <div className="absolute bottom-4 left-6 w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                      <div className="absolute bottom-7 left-10 w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                      {/* Trend line */}
                      <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-500 origin-bottom-left rotate-30" />
                    </div>
                    <p className="text-[10px] text-slate-400 font-mono">Slope tracks continuous height/salary</p>
                  </div>
                )}
              </div>
              <p className="text-[10px] text-slate-400 leading-normal text-center font-medium">
                {content[activeBranch].visualDesc}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
