import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, HelpCircle, Users, Activity, Eye } from 'lucide-react';

export default function PageUnsupervised() {
  const [activeBranch, setActiveBranch] = useState<'clustering' | 'pattern'>('clustering');
  const [isClustered, setIsClustered] = useState<boolean>(false);

  const content = {
    overview: {
      title: "What is Unsupervised Learning?",
      def: "Unsupervised Learning is a type of machine learning where the model is given raw, unclassified data with no answers (labels) or human guidance.",
      whyUnsupervised: "It is called 'unsupervised' because there are no correct answers or human supervisors. The computer must find patterns entirely on its own.",
      example: "Scanning raw database rows to self-categorize customer shopping behavior."
    },
    clustering: {
      title: "Clustering (Grouping)",
      def: "Clustering is the process of grouping raw, similar data points together based on their natural features and closeness.",
      example: "Customer segmentation: Grouping online buyers into 'deal-seekers' or 'luxury-buyers' to personalize ads.",
      visualTitle: "Interactive Clustering Simulation",
      visualDesc: "Click 'Clustering' above to see chaotic, raw dots group themselves into logical colored clusters based on distances."
    },
    pattern: {
      title: "Pattern Discovery (Anomaly Detection)",
      def: "Pattern Discovery finds hidden structures, rare associations, or unusual anomalies in massive raw datasets.",
      example: "Credit fraud: Spotting a sudden unusual high-value transaction in a different country that signals a card breach.",
      visualTitle: "Interactive Anomaly Tracker",
      visualDesc: "A model scans consistent steady green traffic and flags a sudden, abnormal spiked red dot as an anomaly."
    }
  };

  return (
    <div id="page-unsupervised-container" className="space-y-8 max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="space-y-2 text-center sm:text-left">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
          Chapter 05
        </span>
        <h2 className="text-3xl font-extrabold text-slate-800 font-display">Unsupervised Learning: Finding Hidden Order</h2>
        <p className="text-sm text-slate-500">
          Discover how computers find hidden patterns, clusters, and unusual events without human labels.
        </p>
      </div>

      {/* Core Concept: Definition & Why Unsupervised */}
      <div className="glass-card rounded-2xl p-6 sm:p-8 border border-blue-100/60 shadow-xs grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-500 flex items-center justify-center text-white shadow-xs">
              <Sparkles className="w-5 h-5" />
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
            <span className="text-[10px] font-mono font-bold text-indigo-500 uppercase">Why is it called "Unsupervised"?</span>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              💡 {content.overview.whyUnsupervised}
            </p>
          </div>
        </div>

        {/* Real-Life Example illustration */}
        <div className="p-5 bg-blue-50/40 rounded-xl border border-blue-100/20 space-y-3">
          <span className="text-[10px] font-mono font-bold text-blue-500 uppercase block">The Explorer Analogy</span>
          <p className="text-xs text-slate-600 leading-relaxed">
            Imagine dropping an explorer on an uncharted island. Without a map, they must walk around and self-group regions based on terrain features.
          </p>
          <div className="p-3 bg-white/70 rounded-lg border border-blue-100/30 text-xs text-slate-500 font-medium">
            📂 <strong>Raw Example:</strong> {content.overview.example}
          </div>
        </div>
      </div>

      {/* Interactive Tabs for the Two Branches: Clustering & Pattern Discovery */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">The Two Core Branches</p>
          <div className="flex gap-1.5 p-1 bg-blue-50/50 rounded-xl border border-blue-100/30">
            <button
              onClick={() => setActiveBranch('clustering')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                activeBranch === 'clustering'
                  ? 'bg-blue-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              Clustering
            </button>
            <button
              onClick={() => setActiveBranch('pattern')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                activeBranch === 'pattern'
                  ? 'bg-blue-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              Pattern Discovery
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
                  {activeBranch === 'clustering' ? <Users className="w-5 h-5" /> : <Activity className="w-5 h-5" />}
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
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">Visual Model Sandbox</span>
                {activeBranch === 'clustering' && (
                  <button
                    onClick={() => setIsClustered(!isClustered)}
                    className="text-[10px] bg-blue-500 text-white px-2 py-1 rounded-md font-bold hover:bg-blue-600 cursor-pointer"
                  >
                    {isClustered ? "Scatter Dots" : "Run Clustering"}
                  </button>
                )}
              </div>

              <div className="h-32 bg-slate-50 rounded-xl border border-slate-200/50 flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
                {activeBranch === 'clustering' ? (
                  /* Clustering Sandbox */
                  <div className="relative w-full h-full flex items-center justify-center">
                    {/* Clustered layout vs Scattered layout */}
                    <motion.div className="flex gap-8 relative" layout>
                      {/* Cluster 1 */}
                      <motion.div className={`flex flex-wrap w-8 h-8 rounded-full bg-red-100 border border-red-200 p-1 items-center justify-center gap-1 transition-all ${isClustered ? 'translate-x-0' : '-translate-x-4 -translate-y-2'}`} layout>
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                      </motion.div>

                      {/* Cluster 2 */}
                      <motion.div className={`flex flex-wrap w-8 h-8 rounded-full bg-blue-100 border border-blue-200 p-1 items-center justify-center gap-1 transition-all ${isClustered ? 'translate-x-0' : 'translate-x-4 translate-y-3'}`} layout>
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                      </motion.div>
                    </motion.div>
                    <div className="absolute bottom-1 text-[9px] font-mono text-slate-400">
                      {isClustered ? "Groups identified by closeness!" : "Messy raw inputs scatter"}
                    </div>
                  </div>
                ) : (
                  /* Pattern/Anomaly Sandbox */
                  <div className="space-y-2 w-full">
                    <div className="flex justify-center gap-1.5 items-end h-10 w-2/3 mx-auto border-b border-slate-200">
                      <div className="w-2.5 h-4 bg-emerald-500 rounded-t-xs" />
                      <div className="w-2.5 h-5 bg-emerald-500 rounded-t-xs" />
                      <div className="w-2.5 h-4 bg-emerald-500 rounded-t-xs" />
                      {/* Anomaly */}
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                        className="w-2.5 h-9 bg-red-500 rounded-t-xs relative"
                      >
                        <span className="absolute top-[-14px] left-[-3px] text-[8px] font-mono font-bold text-red-600 bg-red-50 px-0.5 rounded border border-red-200">ALERT</span>
                      </motion.div>
                      <div className="w-2.5 h-5 bg-emerald-500 rounded-t-xs" />
                      <div className="w-2.5 h-4 bg-emerald-500 rounded-t-xs" />
                    </div>
                    <p className="text-[9px] text-slate-400 font-mono">The high red bar deviates from normal green flow</p>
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
