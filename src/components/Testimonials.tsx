import { Award, Crown, Sparkles, GraduationCap, Users, Heart } from "lucide-react";
import { motion } from "motion/react";
import SafeImage from "./SafeImage";

export default function Testimonials() {
  const coreTeam: {
    name: string;
    role: string;
    initials: string;
    gradient: string;
    icon: any;
    image?: string;
    description: string;
  }[] = [
    {
      name: "Govind Shukla",
      role: "Founder & CEO",
      initials: "GS",
      gradient: "from-blue-600 to-emerald-600 shadow-blue-500/20",
      icon: Crown,
      description: "Visionary leader driving national social transformation, establishing transparent, government-recognized grassroots initiatives to create long-term developmental impact.",
    },
    {
      name: "Sagarika Jaiswal",
      role: "Head of Core Member",
      initials: "SJ",
      gradient: "from-emerald-500 to-teal-600 shadow-emerald-500/20",
      icon: Award,
      description: "Supervises key foundation operations, guides national campaign strategies, and coordinates core executive committees with high-efficiency workflows.",
    },
    {
      name: "Khush Gupta",
      role: "Deputy Head of Core Member",
      initials: "KG",
      gradient: "from-blue-500 to-indigo-600 shadow-blue-500/20",
      icon: Sparkles,
      description: "Supports administrative planning and handles the direct coordination of on-the-ground local volunteer networks during primary supply drives.",
    },
    {
      name: "Iniya Radhakrishnan",
      role: "Head of Internship Department",
      initials: "IR",
      gradient: "from-purple-500 to-violet-600 shadow-purple-500/20",
      icon: GraduationCap,
      description: "Manages robust virtual and on-the-ground internship programs (Project VIKAS), guiding and mentoring thousands of young contributors across India.",
    },
  ];

  return (
    <section id="volunteers" className="py-24 bg-slate-50/40 relative scroll-mt-12 overflow-hidden">
      {/* Background visual styling */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-blue-50/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-emerald-50/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-100 px-4 py-1.5 rounded-full mb-6">
            <Heart className="w-4 h-4 text-emerald-600 fill-emerald-50" />
            <span className="font-sans font-bold text-xs text-emerald-800 uppercase tracking-wider">
              Our Team & Force
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tighter leading-tight mb-4">
            The Pillars of Our Action
          </h2>
          <p className="font-sans text-slate-600 text-sm sm:text-base leading-relaxed">
            Meet the leadership and coordinators guiding our mission, along with our active national network of dedicated field volunteers.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {coreTeam.map((member, idx) => {
            const Icon = member.icon;
            return (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-white rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 p-8 flex flex-col items-center text-center relative group"
              >
                {/* Decorative mini role badge icon on top right */}
                <div className="absolute top-6 right-6 p-2 bg-slate-50 rounded-xl group-hover:bg-emerald-50 group-hover:text-emerald-600 text-slate-400 transition-colors">
                  <Icon className="w-4 h-4" />
                </div>

                {/* Profile Image or Initials Circle */}
                <div className="relative w-20 h-20 mb-6 transform group-hover:scale-105 transition-transform duration-300 flex-shrink-0">
                  {member.image ? (
                    <SafeImage
                      src={member.image}
                      alt={member.name}
                      category="member"
                      className="w-full h-full object-cover rounded-2xl shadow-lg border border-slate-100/50"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className={`w-full h-full rounded-2xl bg-gradient-to-tr ${member.gradient} flex items-center justify-center text-white font-display font-black text-2xl shadow-lg`}>
                      {member.initials}
                    </div>
                  )}
                </div>

                {/* Name */}
                <h3 className="font-display font-bold text-lg text-slate-900 mb-2">
                  {member.name}
                </h3>

                {/* Role label badge */}
                <span className="inline-block font-sans font-semibold text-xs text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full mb-4">
                  {member.role}
                </span>

                {/* Role Description */}
                <p className="font-sans text-slate-500 text-sm leading-relaxed">
                  {member.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Active Volunteers Spotlight Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 rounded-[32px] p-8 sm:p-12 text-white border border-slate-800 shadow-2xl relative overflow-hidden"
        >
          {/* Decorative ambient glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-emerald-400 font-display font-black text-2xl shadow-md border border-white/10 flex-shrink-0">
                30+
              </div>
              <div>
                <h3 className="font-display font-black text-2xl sm:text-3xl tracking-tight mb-2">
                  And 30+ Dedicated On-the-ground Volunteers
                </h3>
                <p className="font-sans text-emerald-100/80 text-sm sm:text-base max-w-2xl">
                  Our core operations are supported by a powerful, multi-state grid of thirty plus volunteers who manage daily nutrition drives, distribute clean clothing, plant native saplings, and conduct rural training.
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 bg-white/5 border border-white/10 px-5 py-3 rounded-2xl backdrop-blur-sm">
              <Users className="w-5 h-5 text-emerald-400" />
              <span className="font-sans font-medium text-sm tracking-wide text-emerald-200">
                Active Ground Force
              </span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
