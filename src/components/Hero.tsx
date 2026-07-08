import { ArrowRight, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import SafeImage from "./SafeImage";

interface HeroProps {
  onJoinClick: () => void;
  onLearnMoreClick: () => void;
}

export default function Hero({ onJoinClick, onLearnMoreClick }: HeroProps) {
  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 bg-gradient-to-b from-emerald-50/40 via-blue-50/20 to-white overflow-hidden">
      {/* Abstract Background Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-emerald-200/20 to-blue-200/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 left-[-100px] w-[350px] h-[350px] bg-emerald-100/10 rounded-full blur-2xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-100 px-4 py-1.5 rounded-full mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-sans font-semibold text-xs text-emerald-800 uppercase tracking-wider">
              Empowering Communities Across Cities
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-black text-4xl sm:text-5xl lg:text-7xl text-slate-900 tracking-tighter leading-[1.1] mb-6"
          >
            Creating Change <br className="hidden sm:inline" />
            <span className="text-blue-600 underline decoration-emerald-300 decoration-4 underline-offset-8">Together.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-sans text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mb-8"
          >
            InAmigos Foundation is dedicated to empowering marginalized communities through modern education, vital healthcare services, sustainable ecological preservation, and rural livelihood programs.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-14"
          >
            <button
              onClick={onJoinClick}
              className="group font-sans font-bold text-base text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 transition-all px-8 py-4 rounded-full shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/35 cursor-pointer flex items-center justify-center space-x-2"
            >
              <span>Join Us Today</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onLearnMoreClick}
              className="group font-sans font-bold text-base text-emerald-700 bg-white border-2 border-emerald-100 hover:border-emerald-300 active:scale-95 transition-all px-8 py-4 rounded-full hover:bg-emerald-50/50 cursor-pointer flex items-center justify-center space-x-1"
            >
              <span>Learn More</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Hero Image Block - Full width aspect with premium border and layout */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-white/80"
        >
          {/* Glassmorphic Overlay Card on the Image (Very premium feature) */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent z-10 pointer-events-none" />
          <div className="absolute bottom-6 left-6 right-6 lg:bottom-10 lg:left-10 z-20 text-white flex flex-col md:flex-row md:items-end md:justify-between gap-4 pointer-events-none">
            <div className="max-w-md">
              <p className="font-mono text-xs text-emerald-400 font-bold uppercase tracking-widest mb-1">
                Volunteer Fieldwork
              </p>
              <h3 className="font-display font-bold text-xl sm:text-2xl leading-tight">
                Empowering children & restoration of ecological ecosystems
              </h3>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 px-5 py-3 rounded-2xl flex items-center space-x-3">
              <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
              <p className="font-sans text-xs font-semibold">
                Active Campaigns across 25+ Indian Cities
              </p>
            </div>
          </div>

          <SafeImage
            src="https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1200&auto=format&fit=crop"
            alt="InAmigos Foundation community volunteer support work"
            category="Project SEVA"
            className="w-full h-[320px] sm:h-[450px] lg:h-[550px] object-cover hover:scale-102 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>
    </section>
  );
}
