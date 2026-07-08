import { useEffect, useState, useRef } from "react";
import { stats } from "../data";
import { motion, useInView } from "motion/react";
import { Trophy, Award, Landmark, UserCheck } from "lucide-react";

function CountUp({ value, duration = 2000 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function SocialImpact() {
  const iconsMap = (id: string) => {
    switch (id) {
      case "stat-vol":
        return <UserCheck className="w-8 h-8 text-emerald-600" />;
      case "stat-ben":
        return <Award className="w-8 h-8 text-blue-600" />;
      case "stat-cam":
        return <Trophy className="w-8 h-8 text-amber-600" />;
      case "stat-cit":
        return <Landmark className="w-8 h-8 text-cyan-600" />;
      default:
        return <Award className="w-8 h-8 text-slate-600" />;
    }
  };

  return (
    <section id="impact" className="py-24 bg-gradient-to-tr from-emerald-600 to-blue-700 text-white relative overflow-hidden scroll-mt-12">
      {/* Decorative patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_50%)]" />
      <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-white/5 rounded-full blur-2xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Intro */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-sans font-bold text-xs uppercase tracking-widest text-emerald-200 mb-2">
            Our Journey of Action
          </p>
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tighter leading-tight mb-4">
            The Footprint of Our Collective Action
          </h2>
          <p className="font-sans text-emerald-100 text-sm sm:text-base leading-relaxed">
            Every volunteer hours and every citizen support translates into structured aid. Here is the cumulative impact of our joint efforts in numbers.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white/10 backdrop-blur-md border border-white/10 rounded-[32px] p-8 flex flex-col items-center text-center shadow-lg hover:bg-white/15 transition-all duration-300"
            >
              {/* Icon Circle */}
              <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-md shadow-slate-900/10">
                {iconsMap(stat.id)}
              </div>

              {/* Big Animated Number */}
              <div className="font-display font-extrabold text-4xl sm:text-5xl mb-2 tracking-tight">
                <CountUp value={stat.value} />
                <span className="text-emerald-300 ml-0.5">{stat.suffix}</span>
              </div>

              {/* Label */}
              <p className="font-sans font-medium text-emerald-100 text-sm sm:text-base">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Quote overlay */}
        <div className="mt-16 text-center max-w-xl mx-auto border-t border-white/10 pt-8">
          <p className="font-sans italic text-sm text-emerald-100">
            "We make a living by what we get, but we make a life by what we give."
          </p>
          <p className="font-sans text-xs font-semibold text-emerald-300 mt-2 uppercase tracking-wider">
            — Winston Churchill
          </p>
        </div>

      </div>
    </section>
  );
}
