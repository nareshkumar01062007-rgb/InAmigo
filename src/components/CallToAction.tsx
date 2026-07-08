import { ArrowRight, Gift } from "lucide-react";
import { motion } from "motion/react";

interface CallToActionProps {
  onJoinClick: () => void;
  onSupportClick: () => void;
}

export default function CallToAction({ onJoinClick, onSupportClick }: CallToActionProps) {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Decorative colored blobs in the background */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-emerald-100/30 rounded-full blur-3xl -z-10" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-[300px] h-[300px] bg-blue-100/30 rounded-full blur-2xl -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative bg-gradient-to-tr from-slate-900 via-slate-800 to-emerald-950 text-white rounded-[32px] p-8 sm:p-12 lg:p-16 shadow-2xl overflow-hidden border border-slate-800"
        >
          {/* Subtle grid pattern overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.15),transparent_40%)]" />

          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <span className="font-mono text-xs text-emerald-400 font-bold uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full mb-6 inline-block">
              Immediate Opportunity
            </span>

            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tighter leading-tight mb-6">
              Become a Volunteer Today
            </h2>

            <p className="font-sans text-slate-300 text-sm sm:text-base leading-relaxed mb-8 max-w-xl mx-auto">
              Your dedication, time, and skills are the core catalysts for lasting transformation. Join InAmigos Foundation and let's craft safer, healthier, and greener futures together.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onJoinClick}
                className="w-full sm:w-auto font-sans font-bold text-base text-slate-950 bg-emerald-400 hover:bg-emerald-300 active:scale-95 transition-all px-8 py-4 rounded-full shadow-lg shadow-emerald-400/10 hover:shadow-emerald-400/25 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Join Us Now</span>
                <ArrowRight className="w-5 h-5 text-slate-950" />
              </button>
              
              <button
                onClick={onSupportClick}
                className="w-full sm:w-auto font-sans font-bold text-base text-white bg-white/10 hover:bg-white/20 active:scale-95 transition-all px-8 py-4 rounded-full border border-white/20 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Gift className="w-5 h-5 text-emerald-400" />
                <span>Support Our Mission</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
