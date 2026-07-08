import * as Icons from "lucide-react";
import { missions } from "../data";
import { motion } from "motion/react";

// Helper to resolve Lucide icons dynamically
function MissionIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.HelpCircle className={className} />;
  return <IconComponent className={className} />;
}

export default function Mission() {
  return (
    <section id="mission" className="py-20 bg-slate-50/50 border-y border-slate-100 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 px-3.5 py-1 rounded-full mb-4">
            <Icons.Target className="w-4 h-4 text-blue-600" />
            <span className="font-sans font-bold text-xs text-blue-800 uppercase tracking-wider">
              Our Core Pillars
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tighter leading-tight mb-4">
            What We Are Fighting For
          </h2>
          <p className="font-sans text-slate-600 text-base leading-relaxed">
            By dedicating resources and organizing specialized circles, InAmigos Foundation is driving substantial transformation across four crucial spheres of sustainable social growth.
          </p>
        </div>

        {/* Mission Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {missions.map((mission, idx) => {
            return (
              <motion.div
                key={mission.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative group bg-white p-8 rounded-[32px] border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                {/* Decorative background accent card */}
                <div className={`absolute top-0 left-0 right-0 h-2 rounded-t-[32px] bg-gradient-to-r ${
                  mission.id === "edu" ? "from-blue-500 to-sky-400" :
                  mission.id === "health" ? "from-rose-500 to-pink-400" :
                  mission.id === "env" ? "from-emerald-500 to-green-400" :
                  "from-sky-500 to-cyan-400"
                }`} />

                <div className="pt-2">
                  {/* Icon Block with customized soft backgrounds */}
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-tr ${
                    mission.id === "edu" ? "from-blue-50 to-blue-100 text-blue-600" :
                    mission.id === "health" ? "from-rose-50 to-rose-100 text-rose-600" :
                    mission.id === "env" ? "from-emerald-50 to-emerald-100 text-emerald-600" :
                    "from-sky-50 to-sky-100 text-sky-600"
                  }`}>
                    <MissionIcon name={mission.iconName} className="w-6 h-6" />
                  </div>

                  <h3 className="font-display font-bold text-xl text-slate-800 mb-3 group-hover:text-emerald-600 transition-colors">
                    {mission.title}
                  </h3>

                  <p className="font-sans text-slate-600 text-sm leading-relaxed mb-6">
                    {mission.description}
                  </p>
                </div>

                <div className="flex items-center text-xs font-semibold text-slate-400 group-hover:text-emerald-600 transition-colors">
                  <span>Learn more</span>
                  <Icons.ArrowUpRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
