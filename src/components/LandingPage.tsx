import { motion } from 'motion/react';
import { Cpu, Brain, Sparkles, ArrowRight, GraduationCap } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  // Define positions for floating neural network particles
  const particles = [
    { x: '10%', y: '15%', delay: 0, size: 40 },
    { x: '85%', y: '12%', delay: 1.5, size: 30 },
    { x: '15%', y: '75%', delay: 0.8, size: 50 },
    { x: '80%', y: '80%', delay: 2.2, size: 45 },
    { x: '75%', y: '40%', delay: 3.1, size: 35 },
    { x: '20%', y: '45%', delay: 1.9, size: 25 },
  ];

  return (
    <div
      id="landing-container"
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-white via-[#F8FCFF] via-[#EDF7FF] via-[#D8F0FF] to-[#C8EAFF] px-4 py-12"
    >
      {/* Animated Floating Particles Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {particles.map((p, idx) => (
          <motion.div
            key={idx}
            className="absolute rounded-full bg-blue-400/10 border border-blue-400/20 flex items-center justify-center backdrop-blur-[2px]"
            style={{
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [0, -15, 0],
              rotate: [0, 360],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 6 + idx * 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: p.delay,
            }}
          >
            {idx % 2 === 0 ? (
              <Brain className="w-1/2 h-1/2 text-blue-500/20" />
            ) : (
              <Cpu className="w-1/2 h-1/2 text-blue-500/20" />
            )}
          </motion.div>
        ))}

        {/* Neural Connections (SVG Lines) */}
        <svg className="absolute inset-0 w-full h-full opacity-30">
          <motion.path
            d="M 12% 17% L 21% 46% L 17% 76% M 83% 14% L 77% 41% L 81% 81% M 21% 46% L 77% 41%"
            stroke="url(#line-grad)"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="6 6"
            animate={{
              strokeDashoffset: [0, -40],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
          <defs>
            <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.4" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Main Glassmorphic Panel */}
      <motion.div
        id="hero-panel"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-2xl text-center glass-card rounded-3xl p-8 sm:p-12 md:p-16 border-blue-100/60 shadow-xl overflow-hidden"
      >
        {/* Subtle top decoration */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-300 via-blue-500 to-blue-200" />

        {/* Floating badge */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full text-xs font-semibold text-blue-600 mb-6"
        >
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Interactive Academy Course</span>
        </motion.div>

        {/* Lecture details */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xs sm:text-sm font-mono tracking-widest text-blue-500 uppercase font-bold mb-2"
        >
          Lecture 01
        </motion.p>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-800 mb-4"
        >
          Machine Learning <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">Basics</span>
        </motion.h1>

        {/* Separator line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 80 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="h-1 bg-blue-500 mx-auto rounded-full mb-8"
        />

        {/* Prepared by metadata */}
        <div className="mb-10 text-slate-600 space-y-1">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-sm font-medium text-slate-500 font-mono"
          >
            Prepared by <span className="font-bold text-slate-800">Muhammad Sami</span>
          </motion.p>
        </div>

        {/* Interactive Features Preview badges */}
        <div className="grid grid-cols-3 gap-2.5 max-w-md mx-auto mb-10 text-xs text-slate-500 font-medium">
          <div className="flex flex-col items-center gap-1 p-2.5 rounded-xl bg-white/40 border border-blue-50/50">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Interactive Labs</span>
          </div>
          <div className="flex flex-col items-center gap-1 p-2.5 rounded-xl bg-white/40 border border-blue-50/50">
            <Brain className="w-4 h-4 text-blue-500" />
            <span>Visual Concept Maps</span>
          </div>
          <div className="flex flex-col items-center gap-1 p-2.5 rounded-xl bg-white/40 border border-blue-50/50">
            <GraduationCap className="w-4 h-4 text-emerald-500" />
            <span>Certified Quiz</span>
          </div>
        </div>

        {/* Animated CTA Button */}
        <motion.button
          id="btn-start-learning"
          onClick={onStart}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold text-lg shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 transition-all duration-300 cursor-pointer"
        >
          <span>Start Learning</span>
          <motion.div
            animate={{ x: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.div>
        </motion.button>
      </motion.div>
    </div>
  );
}
