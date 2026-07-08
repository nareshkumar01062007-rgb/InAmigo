import { useState } from "react";
import { galleryItems } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { Image, ZoomIn, Heart } from "lucide-react";
import SafeImage from "./SafeImage";

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const filters = ["All", "Project SEVA", "Project BACHPANSHALA", "Project JEEV", "Project PRAKRITI", "Project VIKAS"];

  const filteredItems = activeFilter === "All"
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="py-20 bg-white scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-100 px-3.5 py-1 rounded-full mb-4">
            <Image className="w-4 h-4 text-emerald-600" />
            <span className="font-sans font-bold text-xs text-emerald-800 uppercase tracking-wider">
              Visual Chronicles
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tighter leading-tight mb-4">
            Moments of Happiness & Change
          </h2>
          <p className="font-sans text-slate-600 text-base leading-relaxed">
            A glimpse into our regular field activities, showing our wonderful volunteers, direct actions, and the heartwarming smiles of those we support.
          </p>
        </div>

        {/* Gallery Filter controls */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-4xl mx-auto">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`font-sans font-semibold text-xs sm:text-sm px-4 py-2 rounded-full cursor-pointer transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/10"
                  : "bg-slate-50 text-slate-600 border border-slate-100 hover:bg-slate-100"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative h-80 rounded-[32px] overflow-hidden shadow-sm cursor-pointer border border-slate-100"
                onClick={() => setLightboxImage(item.image)}
              >
                {/* Image block */}
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  category={item.category}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Hover overlay with Glassmorphism */}
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 z-10">
                  <div className="flex justify-between items-start">
                    <span className="font-sans font-bold text-[10px] uppercase tracking-wider bg-white/20 backdrop-blur-md border border-white/30 text-white px-2.5 py-1 rounded-full">
                      {item.category}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="font-display font-semibold text-sm line-clamp-1">
                      {item.title}
                    </p>
                    <p className="font-sans text-[11px] text-emerald-300 font-medium flex items-center mt-1">
                      <Heart className="w-3 h-3 fill-emerald-400 text-emerald-400 mr-1" />
                      <span>InAmigos Campaign</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-slate-900/90 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setLightboxImage(null)}
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-3xl border-4 border-white shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setLightboxImage(null)}
                  className="absolute top-4 right-4 z-55 p-2 bg-slate-900/60 hover:bg-slate-900 text-white rounded-full transition-colors cursor-pointer"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <SafeImage
                  src={lightboxImage}
                  alt="Enlarged view"
                  className="max-w-full max-h-[80vh] object-contain"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
