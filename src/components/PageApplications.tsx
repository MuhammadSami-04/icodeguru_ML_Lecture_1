import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Globe,
  Heart,
  Wallet,
  GraduationCap,
  Sprout,
  Car,
  Play,
  Youtube,
  MapPin,
  MessageSquare,
  ShoppingBag,
  ShieldAlert,
  Shield,
  Eye,
  Mic,
  X,
  ChevronRight,
  Info
} from 'lucide-react';
import { ApplicationCard } from '../types';

export default function PageApplications() {
  const [selectedApp, setSelectedApp] = useState<ApplicationCard | null>(null);

  const applications: ApplicationCard[] = [
    {
      id: "healthcare",
      title: "Healthcare Diagnostics",
      category: "Medicine",
      iconName: "Heart",
      company: "Google Health, IBM Watson, PathAI",
      summary: "Diagnosing diseases and identifying tumors using high-precision Computer Vision.",
      explanation: "ML algorithms process thousands of X-rays, MRIs, and CT scans, identifying anomalies like malignant tumors, tissue scarring, or cellular degeneration often before human radiologists can spot them.",
      howItWorks: [
        "Convolutional Neural Networks (CNNs) analyze medical images pixel by pixel.",
        "Deep networks learn hierarchical features (edges ➔ shapes ➔ lesions).",
        "The model returns a probability score of malignancy or disease severity."
      ],
      realExample: "Google Health built a model that screens for diabetic retinopathy with a higher accuracy rate than standard human ophthalmologists."
    },
    {
      id: "finance",
      title: "Algorithmic Finance",
      category: "Finance",
      iconName: "Wallet",
      company: "JPMorgan Chase, Robinhood, Bloomberg",
      summary: "Automating stock trades, risk valuation, and predicting market fluctuations.",
      explanation: "Modern financial markets process millions of microsecond trades. ML models evaluate economic indicators, social media sentiment, trading volumes, and global news feeds to predict stock price shifts and run high-frequency buy/sell orders.",
      howItWorks: [
        "Natural Language Processing (NLP) parses news feeds and financial reports for sentiment.",
        "Regression models forecast price values in fractions of a second.",
        "Unsupervised anomaly models flag extreme deviation signals to protect assets."
      ],
      realExample: "Quantitative hedge funds use multi-layered reinforcement learning agents to execute high-volume, automated micro-trades that maximize portfolio returns."
    },
    {
      id: "education",
      title: "Smart Adaptive Learning",
      category: "Education",
      iconName: "GraduationCap",
      company: "Duolingo, Khan Academy, Coursera",
      summary: "Personalizing academic curriculum and homework difficulty dynamically.",
      explanation: "No two students learn at the exact same speed. Adaptive learning models analyze a student's response history, speed, and focus habits to suggest personalized homework exercises that maximize retention.",
      howItWorks: [
        "Classification models identify structural student weak-spots or knowledge gaps.",
        "K-Means clustering groups students into similar learner profiles.",
        "Recommendation pipelines propose the most optimal next lesson video or test."
      ],
      realExample: "Duolingo uses machine learning to adapt its language exercises in real time, serving slightly harder questions when you are on a streak and easier questions when you stumble."
    },
    {
      id: "agriculture",
      title: "Precision Agriculture",
      category: "Farming",
      iconName: "Sprout",
      company: "John Deere, Blue River Technology",
      summary: "Identifying crop diseases and optimizing chemical water usage.",
      explanation: "Smart tractors and agricultural drones fly over acreage, utilizing computer vision cameras to evaluate crop health leaf-by-leaf. It allows farmers to apply water and pesticide only where needed.",
      howItWorks: [
        "Computer vision classifies crops vs. weed strands on the fly.",
        "Anomaly detection algorithms identify leaf rot, soil moisture drops, or pest damage.",
        "Regression maps estimate final seasonal crop yields from satellite snapshots."
      ],
      realExample: "John Deere's 'See & Spray' tractors use real-time computer vision to identify weeds and spray herbicide on individual plants, reducing chemical herbicide use by up to 77%."
    },
    {
      id: "self-driving",
      title: "Autonomous Driving",
      category: "Mobility",
      iconName: "Car",
      company: "Tesla, Waymo, Cruise",
      summary: "Navigating open physical roads safely without active human drivers.",
      explanation: "Autonomous vehicles use a suite of high-resolution cameras, LIDAR, and radar to perceive their surroundings. The vehicle must detect objects, predict pedestrian movements, map a lane path, and make physical steering decisions in milliseconds.",
      howItWorks: [
        "3D Computer Vision identifies lane lines, signs, traffic lights, and boundaries.",
        "Recurrent neural networks predict future trajectories of nearby pedestrians and cars.",
        "Reinforcement Learning trains driving policies in high-fidelity computer simulators."
      ],
      realExample: "Waymo's autonomous taxi fleet has driven millions of fully driverless commercial miles on public city streets in San Francisco and Phoenix, boasting safety records matching or exceeding human metrics."
    },
    {
      id: "netflix",
      title: "Netflix Recommendations",
      category: "Entertainment",
      iconName: "Play",
      company: "Netflix Inc.",
      summary: "Personalizing your video catalog homepage and artwork displays.",
      explanation: "Netflix personalizes the exact layout of your dashboard, down to the video trailer, genre rows, and even the thumbnail artwork of movies. It is designed to maximize your watch-time and satisfaction.",
      howItWorks: [
        "Collaborative Filtering analyzes what users with similar watch habits liked.",
        "Content-based algorithms analyze movie genres, actors, and directors.",
        "Multi-armed bandits continuously test different artwork thumbnails on your screen."
      ],
      realExample: "Netflix might show you a romantic poster for 'Stranger Things' if you watch romantic comedies, but an action-packed poster if you watch sci-fi thrillers."
    },
    {
      id: "youtube",
      title: "YouTube Feed Personalization",
      category: "Social Media",
      iconName: "Youtube",
      company: "Google / YouTube LLC",
      summary: "Optimizing the sidebar feed of videos to maximize user watch time.",
      explanation: "YouTube's recommendation system is one of the most powerful attention engines in the world, serving trillions of customized feed screens daily to keep you clicking, watching, and engaging.",
      howItWorks: [
        "A Candidate Generation network filters down billions of videos to a few hundred.",
        "A Ranking Network scores these videos based on your history and demographic indicators.",
        "Dynamic reinforcement loops optimize for long-term subscriber satisfaction."
      ],
      realExample: "YouTube's algorithms immediately shift your recommended feed if you watch just two minutes of a new hobby tutorial, adapting dynamically to your changing interests."
    },
    {
      id: "google-maps",
      title: "Google Maps Route Time",
      category: "Navigation",
      iconName: "MapPin",
      company: "Google Maps",
      summary: "Predicting traffic congestion and estimating accurate Arrival Times.",
      explanation: "Google Maps calculates optimal routes and estimates your exact ETA down to the minute. It evaluates historical road speeds, real-time vehicle GPS feeds, weather conditions, and detour times.",
      howItWorks: [
        "Graph Neural Networks (GNNs) model road intersections as mathematical nodes.",
        "Historical traffic speed statistics establish baseline velocities.",
        "Real-time GPS signals from active mobile devices supply live traffic updates."
      ],
      realExample: "Google Maps integrates historical data with live traffic trends using DeepMind algorithms to estimate ETAs with an error rate of under 5%."
    },
    {
      id: "chatgpt",
      title: "ChatGPT & GenAI",
      category: "Generative AI",
      iconName: "MessageSquare",
      company: "OpenAI, Google (Gemini), Anthropic",
      summary: "Answering complex prompts and generating high-quality human text and code.",
      explanation: "Large Language Models (LLMs) are trained on massive text corpora. They learn the probability of what word comes next in a sentence, resulting in conversational reasoning and advanced text generation.",
      howItWorks: [
        "The Transformer architecture uses 'Attention' weights to link words across paragraphs.",
        "Unsupervised training pre-trains the model on hundreds of billions of web pages.",
        "Reinforcement Learning from Human Feedback (RLHF) aligns outputs for safety and tone."
      ],
      realExample: "ChatGPT reached 100 million monthly active users in just two months, demonstrating unprecedented speed in public adoption of advanced AI software."
    },
    {
      id: "amazon",
      title: "Amazon Shopping Cart",
      category: "E-Commerce",
      iconName: "ShoppingBag",
      company: "Amazon.com Inc.",
      summary: "Recommending items commonly bought together to maximize cart value.",
      explanation: "Amazon tracks your clicking, hovering, purchasing, and wishlist histories to show you: 'Customers who viewed this item also bought...'. This drives billions of dollars in spontaneous cross-selling.",
      howItWorks: [
        "Association Rule Mining (like the Apriori algorithm) discovers item relations.",
        "Matrix factorization decomposes immense user-product purchase grids.",
        "Predictive models forecast inventory demands in localized shipping warehouses."
      ],
      realExample: "Up to 35% of all consumer purchases on Amazon are driven directly by its automated recommendation algorithms."
    },
    {
      id: "fraud-detection",
      title: "Financial Fraud Detection",
      category: "Security",
      iconName: "ShieldAlert",
      company: "Visa, Mastercard, Stripe",
      summary: "Flagging and blocking compromised credit cards in real-time.",
      explanation: "Whenever you swipe your credit card, transaction processors have under 100 milliseconds to approve or block the purchase. An ML model evaluates if the purchase fits your geographic history, spending size, and habits.",
      howItWorks: [
        "Classification models score the probability of fraud based on thousands of variables.",
        "Unsupervised anomaly detection flags purchases in weird locations or at odd hours.",
        "Continuous graph databases evaluate if the retailer has been compromised."
      ],
      realExample: "Mastercard uses advanced decision-forest networks that analyze over 75 billion transaction events annually to block billions of dollars in fraud instantly."
    },
    {
      id: "cybersecurity",
      title: "Proactive Cybersecurity",
      category: "Security",
      iconName: "Shield",
      company: "CrowdStrike, Palo Alto Networks, Cloudflare",
      summary: "Detecting zero-day malware and block malicious server requests.",
      explanation: "Traditional firewalls block known virus signatures. Modern ML cybersecurity models study baseline behavior of server traffic and operating system processes, blocking weird activities that signal a new, unrecorded virus.",
      howItWorks: [
        "Unsupervised density models group normal system process activities.",
        "Anomaly engines flag unexpected background file encryptions (ransomware).",
        "Classification models identify fake phishing URLs in incoming mail."
      ],
      realExample: "Cloudflare filters over 45 million HTTP requests per second, using machine learning models to block DDoS attacks before they can crash server grids."
    },
    {
      id: "recommendations",
      title: "Music Recommendations",
      category: "Entertainment",
      iconName: "Play",
      company: "Spotify (Discover Weekly), Apple Music",
      summary: "Assembling a personalized playlist of brand new songs weekly.",
      explanation: "Spotify's 'Discover Weekly' playlist is a beloved feature. The algorithm identifies songs you haven't heard yet but are highly likely to love, based on your playlist building and skip habits.",
      howItWorks: [
        "Collaborative filtering checks what songs similar playlist creators grouped.",
        "Natural Language Processing scans music blogs and web reviews to group song vibes.",
        "Audio wave models analyze the raw acoustic density, tempo, and key of songs."
      ],
      realExample: "Spotify's Discover Weekly playlist has generated over 2.3 billion hours of user streams, introducing millions of music lovers to indie artists."
    },
    {
      id: "image-rec",
      title: "Face & Image Recognition",
      category: "Vision",
      iconName: "Eye",
      company: "Apple (FaceID), Google Photos",
      summary: "Grouping your photo library by family face, and unlocking screens.",
      explanation: "Your phone's face-unlock feature maps the depth of your eyes, nose, and cheekbones. It converts these geometric features into a 128-dimension vector code, unlocking the device instantly only when your physical profile matches.",
      howItWorks: [
        "Convolutional Neural Networks extract facial landmark nodes.",
        "Samese networks compare the live camera scan against your locked registration photo.",
        "Unsupervised grouping groups Photos into albums of individual friends."
      ],
      realExample: "Apple FaceID has a false-positive rate of less than one in a million, keeping your smartphone securely locked against strangers."
    },
    {
      id: "voice-assistant",
      title: "Smart Voice Assistants",
      category: "Vision",
      iconName: "Mic",
      company: "Amazon (Alexa), Apple (Siri), Google Assistant",
      summary: "Translating spoken language commands and generating synthetic responses.",
      explanation: "Voice assistants translate messy, noisy acoustic waves into text, interpret your intent, and respond with human-like speech. This merges advanced speech recognition, natural language comprehension, and text-to-speech models.",
      howItWorks: [
        "Recurrent neural networks translate physical soundwaves into written characters.",
        "Intent-classification algorithms map questions to functional actions.",
        "WaveNet models synthesize natural-sounding digital spoken speech."
      ],
      realExample: "Over 500 million smart speaker devices are active in global homes, helping users check weather, set timers, and play music using vocal commands."
    }
  ];

  // Helper to map icon strings to Lucide icon components
  const getIcon = (name: string) => {
    switch (name) {
      case "Heart": return Heart;
      case "Wallet": return Wallet;
      case "GraduationCap": return GraduationCap;
      case "Sprout": return Sprout;
      case "Car": return Car;
      case "Play": return Play;
      case "Youtube": return Youtube;
      case "MapPin": return MapPin;
      case "MessageSquare": return MessageSquare;
      case "ShoppingBag": return ShoppingBag;
      case "ShieldAlert": return ShieldAlert;
      case "Shield": return Shield;
      case "Eye": return Eye;
      case "Mic": return Mic;
      default: return Globe;
    }
  };

  return (
    <div id="page-applications" className="space-y-12">
      {/* Page Header */}
      <div className="space-y-2">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">Chapter 07</span>
        <h2 className="text-3xl font-extrabold text-slate-800">Real-World Machine Learning Applications</h2>
        <p className="text-sm text-slate-500 max-w-2xl">
          Machine Learning is not theoretical. It actively operates behind-the-scenes in almost every industry, optimizing routes, detecting cyber threats, and curing diseases. Click on any sector to inspect its mechanics and company case studies.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {applications.map((app) => {
          const AppIcon = getIcon(app.iconName);
          return (
            <motion.button
              id={`app-card-${app.id}`}
              key={app.id}
              onClick={() => setSelectedApp(app)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="text-left glass-card glass-card-hover rounded-2xl p-6 border-blue-50 hover:border-blue-300 transition-all duration-300 cursor-pointer flex flex-col justify-between h-56 group"
            >
              <div className="space-y-3">
                {/* Header Row */}
                <div className="flex justify-between items-center">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                    <AppIcon className="w-5 h-5" />
                  </div>
                  <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                    {app.category}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-800 group-hover:text-blue-600 transition-colors leading-tight">
                    {app.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                    {app.summary}
                  </p>
                </div>
              </div>

              {/* Action indicator */}
              <div className="flex items-center gap-1 text-[10px] font-bold font-mono text-blue-500 mt-2">
                <span>View Mechanics</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Detailed Modal Popup Overlay */}
      <AnimatePresence>
        {selectedApp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedApp(null)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
            />

            {/* Modal Sheet */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-blue-100 z-10 max-h-[90vh] flex flex-col"
            >
              {/* Top Accent Strip */}
              <div className="h-2 bg-gradient-to-r from-blue-400 via-blue-600 to-sky-400 shrink-0" />

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-6 overflow-y-auto no-scrollbar flex-1">
                {/* Header Row */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      {(() => {
                        const AppIcon = getIcon(selectedApp.iconName);
                        return <AppIcon className="w-6 h-6" />;
                      })()}
                    </div>
                    <div>
                      <span className="text-[9px] font-mono font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100 uppercase">
                        {selectedApp.category}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-800 leading-tight">
                        {selectedApp.title}
                      </h3>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedApp(null)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="w-5.5 h-5.5" />
                  </button>
                </div>

                {/* Concept description */}
                <div className="space-y-1.5">
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Concept Overview</h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {selectedApp.explanation}
                  </p>
                </div>

                {/* How it works (The ML magic under the hood) */}
                <div className="bg-blue-50/30 p-5 rounded-2xl border border-blue-100/40 space-y-3">
                  <h4 className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider flex items-center gap-1.5">
                    <Info className="w-4 h-4" />
                    How Machine Learning Solves This
                  </h4>
                  <ul className="space-y-2.5 text-xs text-slate-600">
                    {selectedApp.howItWorks.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-blue-100/70 text-blue-700 flex items-center justify-center text-[10px] font-bold font-mono shrink-0">
                          {idx + 1}
                        </span>
                        <span className="pt-0.5 leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Corporate Case Studies / Company logos */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-1">
                  <div className="p-3.5 bg-slate-50 border rounded-xl">
                    <p className="font-bold text-slate-500 font-mono text-[9px] uppercase mb-1">Key Companies Operating</p>
                    <p className="font-semibold text-slate-700">{selectedApp.company}</p>
                  </div>

                  <div className="p-3.5 bg-emerald-50/30 border border-emerald-100/50 rounded-xl">
                    <p className="font-bold text-emerald-600 font-mono text-[9px] uppercase mb-1">Industry Highlight</p>
                    <p className="text-slate-600 leading-relaxed">{selectedApp.realExample}</p>
                  </div>
                </div>
              </div>

              {/* Close footer button */}
              <div className="p-4 border-t border-slate-50 bg-slate-50/50 text-right shrink-0">
                <button
                  onClick={() => setSelectedApp(null)}
                  className="px-5 py-2 rounded-xl bg-slate-800 text-white font-bold text-xs hover:bg-slate-900 transition-colors cursor-pointer"
                >
                  Close Panel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
