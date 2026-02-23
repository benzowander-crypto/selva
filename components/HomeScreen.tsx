
import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Search, ArrowRight } from 'lucide-react';

interface HomeScreenProps {
  onStart: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onStart }) => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-slate-950">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest">
            <Zap size={12} />
            <span>Next-Gen Forensic Suite</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-none">
            UNMASK THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
              SYNTHETIC
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl font-medium leading-relaxed">
            Advanced AI-powered forensic analysis to detect watermarks, deepfakes, and synthetic media with surgical precision.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onStart}
              className="group relative px-8 py-4 bg-blue-600 text-white rounded-full font-bold text-lg flex items-center space-x-3 overflow-hidden shadow-2xl shadow-blue-500/20"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
              <span>Get Started</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24"
        >
          {[
            {
              icon: <Shield className="text-blue-400" />,
              title: "SynthID Detection",
              desc: "Identify Google's SynthID watermarks embedded in pixels."
            },
            {
              icon: <Search className="text-indigo-400" />,
              title: "Forensic Scan",
              desc: "Deep pixel analysis to find artifacts of generative models."
            },
            {
              icon: <Zap className="text-purple-400" />,
              title: "Instant Results",
              desc: "Real-time analysis powered by Gemini 1.5 Pro vision."
            }
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/50 text-left hover:border-slate-700 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Footer Decoration */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
    </div>
  );
};

export default HomeScreen;
