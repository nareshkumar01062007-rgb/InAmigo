import * as Icons from "lucide-react";
import { benefits } from "../data";
import { motion } from "motion/react";

function BenefitIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.Check className={className} />;
  return <IconComponent className={className} />;
}

export default function WhyVolunteer() {
  return (
    <section id="volunteer" className="py-20 bg-slate-50/50 border-y border-slate-100 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Grid with text left, description right */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-100 px-3.5 py-1 rounded-full mb-4">
              <Icons.HeartHandshake className="w-4 h-4 text-emerald-600" />
              <span className="font-sans font-bold text-xs text-emerald-800 uppercase tracking-wider">
                Why Volunteer With Us
              </span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tighter leading-tight">
              Change Your Career, Mindset, and Society Simultaneously
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="font-sans text-slate-600 text-base leading-relaxed">
              Volunteering is not merely about donating time; it is about building shared futures, nurturing systemic community health, and learning to lead with radical empathy. Here is what you stand to gain by joining our circle.
            </p>
          </div>
        </div>

        {/* Benefits Cards Layout - Modern Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Checkmark and Icon header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center">
                    <BenefitIcon name={benefit.iconName} className="w-5 h-5" />
                  </div>
                  <div className="flex items-center space-x-1 text-emerald-600 font-sans font-bold text-xs bg-emerald-50/50 px-2.5 py-1 rounded-full">
                    <Icons.CheckCircle2 className="w-3.5 h-3.5 fill-emerald-100" />
                    <span>Verified Benefit</span>
                  </div>
                </div>

                <h3 className="font-display font-bold text-lg text-slate-800 mb-2">
                  {benefit.title}
                </h3>
                <p className="font-sans text-slate-600 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-50 flex items-center text-xs font-semibold text-slate-400">
                <span>InAmigos Circle Member Reward</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
