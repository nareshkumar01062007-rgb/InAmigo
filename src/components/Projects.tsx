import { useState } from "react";
import { projects } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { HeartPulse, GraduationCap, Flame, MapPin } from "lucide-react";
import SafeImage from "./SafeImage";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Education", "Environment", "Healthcare", "Empowerment", "Social Welfare"];

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter(p => p.category === selectedCategory || p.title.toLowerCase().includes(selectedCategory.toLowerCase()));

  return (
    <section id="projects" className="py-20 bg-white scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-100 px-3.5 py-1 rounded-full mb-4">
            <Flame className="w-4 h-4 text-emerald-600 fill-emerald-50" />
            <span className="font-sans font-bold text-xs text-emerald-800 uppercase tracking-wider">
              On the Ground Work
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tighter leading-tight mb-4">
            Our Ongoing Campaigns
          </h2>
          <p className="font-sans text-slate-600 text-base leading-relaxed">
            InAmigos Foundation conducts highly target-driven programs to ensure aid and support reach the hands of community members who need it most.
          </p>
        </div>

        {/* Filter Tab List */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-3xl mx-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`font-sans font-semibold text-xs sm:text-sm px-4 py-2 rounded-full cursor-pointer transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/10"
                  : "bg-slate-50 text-slate-600 border border-slate-100 hover:bg-slate-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="group bg-white rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl overflow-hidden flex flex-col h-full hover:-translate-y-1 transition-all duration-300"
              >
                {/* Project Image block with zoom and category overlay badge */}
                <div className="relative h-56 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent z-10" />
                  <span className="absolute top-4 left-4 z-20 font-sans font-bold text-xs px-3.5 py-1.5 bg-white/95 text-slate-800 rounded-full shadow-sm backdrop-blur-sm">
                    {project.category}
                  </span>
                  <SafeImage
                    src={project.image}
                    alt={project.title}
                    category={project.category}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Body Content */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="font-display font-bold text-lg text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="font-sans text-slate-600 text-sm leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  {/* Impact badge */}
                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center space-x-1.5 text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full font-sans font-bold text-xs">
                      <HeartPulse className="w-4 h-4" />
                      <span>{project.impactBadge}</span>
                    </div>
                    <span className="font-mono text-[10px] text-slate-400 font-semibold tracking-wider uppercase">
                      In progress
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12 text-slate-400 font-sans">
            No projects found in this category. We are launching more soon!
          </div>
        )}

      </div>
    </section>
  );
}
