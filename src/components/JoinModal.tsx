import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, CheckCircle2, Heart, Award, ArrowRight, Loader2, Sparkles } from "lucide-react";

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function JoinModal({ isOpen, onClose }: JoinModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    interest: "Education Support",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.city) {
      alert("Please fill in all details.");
      return;
    }
    
    setIsSubmitting(true);
    // Simulate real API upload
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      city: "",
      interest: "Education Support",
    });
    setIsSuccess(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              resetForm();
              onClose();
            }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white p-6 sm:p-8 text-left shadow-2xl border border-slate-100 z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  resetForm();
                  onClose();
                }}
                className="absolute top-4 right-4 p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {!isSuccess ? (
                <div>
                  {/* Icon and Title */}
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <Heart className="w-5 h-5 fill-emerald-500/10" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl text-slate-900">
                        Join InAmigos Foundation
                      </h3>
                      <p className="font-sans text-xs text-slate-500">
                        Become an active change maker in your city
                      </p>
                    </div>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block font-sans text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent font-sans text-sm transition-all bg-slate-50/50"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-sans text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent font-sans text-sm transition-all bg-slate-50/50"
                        />
                      </div>
                      <div>
                        <label className="block font-sans text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent font-sans text-sm transition-all bg-slate-50/50"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-sans text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Your City
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Mumbai"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent font-sans text-sm transition-all bg-slate-50/50"
                        />
                      </div>
                      <div>
                        <label className="block font-sans text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Area of Interest
                        </label>
                        <select
                          value={formData.interest}
                          onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent font-sans text-sm transition-all bg-slate-50/50 cursor-pointer"
                        >
                          <option value="Education Support">Education Support</option>
                          <option value="Tree Plantation Drive">Tree Plantation Drive</option>
                          <option value="Food Distribution">Food Distribution</option>
                          <option value="Blood Donation Camp">Blood Donation Camp</option>
                          <option value="Women Empowerment">Women Empowerment</option>
                          <option value="Rural Development">Rural Development</option>
                        </select>
                      </div>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-start space-x-3 mt-2">
                      <input
                        type="checkbox"
                        required
                        id="terms"
                        className="mt-1 h-4 w-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                      />
                      <label htmlFor="terms" className="font-sans text-xs text-slate-500 leading-normal cursor-pointer">
                        I pledge to uphold the values of the InAmigos Foundation and actively devote my best efforts to campaigns.
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-sans font-bold text-sm rounded-xl shadow-lg shadow-emerald-600/15 hover:shadow-emerald-600/25 transition-all flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Processing Application...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Application</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                </div>
              ) : (
                <div className="text-center py-6">
                  {/* Success Screen */}
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 fill-emerald-500/10" />
                  </div>

                  <h3 className="font-display font-bold text-2xl text-slate-950 mb-2">
                    Application Received!
                  </h3>
                  
                  <p className="font-sans text-sm text-slate-500 mb-6 max-w-sm mx-auto">
                    Welcome to the family, <strong className="text-slate-800">{formData.name}</strong>! We have registered your support. A regional leader from <strong className="text-slate-800">{formData.city}</strong> will contact you on your registered email shortly.
                  </p>

                  {/* Simulated Volunteer card card */}
                  <div className="bg-gradient-to-tr from-emerald-600 to-emerald-700 text-white rounded-2xl p-6 text-left relative overflow-hidden shadow-xl mb-6 max-w-sm mx-auto">
                    <div className="absolute right-[-20px] bottom-[-20px] opacity-10 text-white">
                      <Sparkles className="w-40 h-40" />
                    </div>
                    
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-1.5">
                        <Heart className="w-5 h-5 fill-white" />
                        <span className="font-display font-bold tracking-tight text-sm">
                          InAmigos Member
                        </span>
                      </div>
                      <span className="font-mono text-[9px] uppercase font-bold bg-white/20 px-2 py-0.5 rounded-full">
                        Volunteer
                      </span>
                    </div>

                    <p className="font-sans text-xs text-emerald-200">Registered Name</p>
                    <p className="font-display font-bold text-lg mb-4">{formData.name}</p>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="font-sans text-[10px] text-emerald-200">City</p>
                        <p className="font-sans font-semibold text-sm">{formData.city}</p>
                      </div>
                      <div>
                        <p className="font-sans text-[10px] text-emerald-200">Domain Interest</p>
                        <p className="font-sans font-semibold text-xs truncate">{formData.interest}</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      resetForm();
                      onClose();
                    }}
                    className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-sans font-semibold text-sm rounded-xl transition-all cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
