import React, { useState, FormEvent } from "react";
import { Calendar, ChevronRight, X, Sparkles, MapPin, Share2, Heart, Clock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import SafeImage from "./SafeImage";

interface EventItem {
  id: string;
  title: string;
  date: string;
  category: "Community" | "Education";
  image: string;
  description: string;
  longDescription: string;
  venue?: string;
  time?: string;
}

export default function Events() {
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [isRegistered, setIsRegistered] = useState(false);
  const [emailInput, setEmailInput] = useState("");

  const eventsList: EventItem[] = [
    {
      id: "ev-water-day",
      title: "World Water Day 2025",
      date: "22 March 2025",
      category: "Community",
      image: "https://images.unsplash.com/photo-1468421870903-4df1664ac249?q=80&w=800&auto=format&fit=crop",
      description: "This event highlights the importance of water conservation and collective action to ensure clean water for all.",
      longDescription: "Under our Prakriti Initiative, InAmigos Foundation is conducting a comprehensive community awareness campaign and cleanliness drive. This event focuses on practical methods of water harvesting, minimizing domestic water waste, and securing drinking water sanitation. Join us to learn from ecological experts and participate in local distribution of water-purifying tools.",
      venue: "Community Center Hall & Online Stream",
      time: "10:00 AM - 02:00 PM IST",
    },
    {
      id: "ev-women-science",
      title: "International Day of Women and Girls in Science 2025",
      date: "11 February 2025",
      category: "Education",
      image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&auto=format&fit=crop",
      description: "Join us on February 11, 2025, to celebrate the International Day of Women and Girls in Science.",
      longDescription: "As part of our commitment to inclusive education, this virtual and physical symposium brings together notable women educators, researchers, and students. We will host interactive science experiments, panel discussions on breaking gender barriers in STEM, and distribute special science kits to underprivileged girls under Project BACHPANSHALA.",
      venue: "InAmigos Virtual Hub & Delhi Education Center",
      time: "11:30 AM - 04:30 PM IST",
    },
    {
      id: "ev-happiness-day",
      title: "International Day of Happiness 2025",
      date: "20 March 2025",
      category: "Community",
      image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=800&auto=format&fit=crop",
      description: "Join us in spreading joy, positivity, and well-being through engaging activities and inspiring discussions.",
      longDescription: "Happiness is a fundamental human goal. InAmigos Foundation is hosting direct interactive sessions with underprivileged children, including art therapy workshops, music and dance, dynamic fun activities, and distributing health hampers (nutritious snacks and chocolates). Let's come together to spark laughter and celebrate the warmth of community bonding.",
      venue: "Sanjay Gandhi National Park Community Grounds",
      time: "09:00 AM - 01:00 PM IST",
    },
  ];

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setIsRegistered(true);
      setTimeout(() => {
        setIsRegistered(false);
        setEmailInput("");
      }, 3000);
    }
  };

  return (
    <section id="events" className="scroll-mt-12 bg-white">
      {/* 1. Header Banner mimicking the exact screenshot style */}
      <div className="relative bg-slate-950 py-16 sm:py-24 text-center overflow-hidden">
        {/* Subtle radial dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/90 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight mb-4"
          >
            Events
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-center justify-center space-x-2 text-sm sm:text-base"
          >
            <span className="text-slate-400 font-medium">Home</span>
            <span className="text-emerald-500">/</span>
            <span className="text-emerald-400 font-semibold">Events</span>
          </motion.div>
        </div>
      </div>

      {/* 2. Events Grid Layout mimicking original cards strictly */}
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-slate-50/50">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-600 font-sans font-bold text-xs uppercase tracking-widest bg-emerald-50 border border-emerald-100 px-4 py-1.5 rounded-full">
            Our Calendar
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tight mt-4 mb-3">
            Events Conducted & Campaigns
          </h2>
          <p className="font-sans text-slate-600 text-sm sm:text-base leading-relaxed">
            Take a look at our global and regional special day celebrations, educational summits, and awareness campaigns built to empower communities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {eventsList.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group h-full"
            >
              {/* Event Image & Absolute Tag */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <SafeImage
                  src={event.image}
                  alt={event.title}
                  category={event.category}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Custom Green tag perfectly mimicking screenshot badge style (at bottom left over the image) */}
                <div className="absolute bottom-0 left-0 bg-[#00c88f] text-white font-sans font-bold text-xs sm:text-sm px-5 py-2.5 rounded-tr-xl z-10 shadow-md">
                  {event.category}
                </div>
              </div>

              {/* Card Contents */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
                <div>
                  {/* Date with green check calendar icon */}
                  <div className="flex items-center text-slate-500 text-xs sm:text-sm font-sans mb-4 space-x-2">
                    <div className="flex items-center justify-center border border-emerald-200 bg-emerald-50 text-emerald-600 rounded-md p-1">
                      <Calendar className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <span className="font-sans text-slate-600 font-medium tracking-tight">
                      {event.date}
                    </span>
                  </div>

                  {/* Title mimicking exactly */}
                  <h3 className="font-sans font-bold text-xl sm:text-2xl text-slate-800 tracking-tight leading-snug hover:text-emerald-600 transition-colors mb-3">
                    {event.title}
                  </h3>

                  {/* Description mimicking exactly */}
                  <p className="font-sans text-slate-500 text-sm leading-relaxed mb-6">
                    {event.description}
                  </p>
                </div>

                {/* Read more button perfectly styled */}
                <div>
                  <button
                    onClick={() => {
                      setSelectedEvent(event);
                      setIsRegistered(false);
                    }}
                    className="font-sans font-semibold text-sm text-white bg-[#00c88f] hover:bg-[#00b07e] active:scale-95 transition-all px-6 py-2.5 rounded-lg flex items-center space-x-2 shadow-sm cursor-pointer"
                  >
                    <span>read more</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 3. Detailed Event Read-More Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-[32px] w-full max-w-2xl overflow-hidden shadow-2xl border border-slate-100 relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 p-2.5 bg-slate-900/80 text-white rounded-full hover:bg-black transition-colors z-20"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Event Main Banner */}
              <div className="relative h-56 sm:h-64 bg-slate-100">
                <img
                  src={selectedEvent.image}
                  alt={selectedEvent.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                
                {/* Left Badge over Image */}
                <div className="absolute bottom-4 left-6 bg-[#00c88f] text-white font-sans font-bold text-xs sm:text-sm px-4 py-1.5 rounded-full uppercase tracking-wider">
                  {selectedEvent.category}
                </div>
              </div>

              {/* Modal Body Info */}
              <div className="p-6 sm:p-8">
                <div className="flex items-center space-x-2 text-emerald-600 font-sans font-bold text-xs sm:text-sm mb-2">
                  <Calendar className="w-4 h-4" />
                  <span>{selectedEvent.date}</span>
                </div>

                <h3 className="font-display font-black text-2xl sm:text-3xl text-slate-900 tracking-tight leading-tight mb-4">
                  {selectedEvent.title}
                </h3>

                <p className="font-sans text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                  {selectedEvent.longDescription}
                </p>

                {/* Logistics Badges */}
                <div className="grid grid-cols-2 gap-4 bg-slate-50 border border-slate-100 p-4 rounded-2xl mb-6 text-xs sm:text-sm font-sans">
                  <div>
                    <span className="block font-bold text-slate-700 mb-1">Location Venue</span>
                    <span className="text-slate-500 font-medium">{selectedEvent.venue || "To be shared"}</span>
                  </div>
                  <div>
                    <span className="block font-bold text-slate-700 mb-1">Time & Schedule</span>
                    <span className="text-slate-500 font-medium">{selectedEvent.time || "Full Day"}</span>
                  </div>
                </div>

                {/* RSVP Newsletter Form */}
                <div className="border-t border-slate-100 pt-6">
                  <h4 className="font-display font-bold text-slate-800 text-base mb-2">
                    Want to receive event updates & invitations?
                  </h4>
                  <p className="font-sans text-slate-500 text-xs mb-4">
                    Subscribe with your email to get live virtual session links, coordinates, and feedback forms.
                  </p>

                  {isRegistered ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl flex items-center space-x-2 text-emerald-800 font-sans font-semibold text-sm"
                    >
                      <Sparkles className="w-5 h-5 text-emerald-600" />
                      <span>Thank you! We've registered you for upcoming alerts.</span>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleRegister} className="flex gap-2">
                      <input
                        type="email"
                        required
                        placeholder="Enter your email address"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        className="font-sans flex-grow border border-slate-200 focus:border-emerald-500 outline-none rounded-xl px-4 py-2.5 text-sm transition-colors text-slate-800"
                      />
                      <button
                        type="submit"
                        className="font-sans font-bold text-sm text-white bg-[#00c88f] hover:bg-[#00b07e] rounded-xl px-5 py-2.5 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Keep Me Updated
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
