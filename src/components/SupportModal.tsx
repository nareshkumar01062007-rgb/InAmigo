import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  CheckCircle2, 
  Gift, 
  CreditCard, 
  ArrowRight, 
  Loader2, 
  Landmark, 
  Copy, 
  Check, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Twitter, 
  Mail, 
  QrCode, 
  Smartphone 
} from "lucide-react";

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SupportModal({ isOpen, onClose }: SupportModalProps) {
  const [activeTab, setActiveTab] = useState<"direct" | "pledge">("direct");
  const [copiedField, setCopiedField] = useState<string | null>(null);
  
  const [pledgeData, setPledgeData] = useState({
    amount: "1000",
    customAmount: "",
    pillar: "General Welfare",
    name: "",
    email: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const predefinedAmounts = ["500", "1000", "2500", "5000"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalAmount = pledgeData.amount === "custom" ? pledgeData.customAmount : pledgeData.amount;
    if (!finalAmount || !pledgeData.name || !pledgeData.email) {
      alert("Please fill in all details.");
      return;
    }
    
    setIsSubmitting(true);
    // Simulate payment submission gateway
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const resetForm = () => {
    setPledgeData({
      amount: "1000",
      customAmount: "",
      pillar: "General Welfare",
      name: "",
      email: "",
    });
    setIsSuccess(false);
  };

  const finalAmountDisplay = pledgeData.amount === "custom" ? pledgeData.customAmount : pledgeData.amount;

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
              className={`relative w-full ${activeTab === "direct" ? "max-w-2xl sm:max-w-3xl" : "max-w-lg"} overflow-hidden rounded-3xl bg-white p-6 sm:p-8 text-left shadow-2xl border border-slate-100 z-10 transition-all duration-300`}
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  resetForm();
                  onClose();
                }}
                className="absolute top-4 right-4 p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer z-20"
              >
                <X className="w-5 h-5" />
              </button>

              {!isSuccess ? (
                <div>
                  {/* Icon, Title, and Tab Swapper */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                        <Gift className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-xl text-slate-900">
                          Support Our Mission
                        </h3>
                        <p className="font-sans text-xs text-slate-500">
                          Empower grassroots communities with your contribution
                        </p>
                      </div>
                    </div>

                    {/* Modern tab swapper */}
                    <div className="flex items-center p-1 bg-slate-100 rounded-xl self-start sm:self-auto">
                      <button
                        type="button"
                        onClick={() => setActiveTab("direct")}
                        className={`px-3.5 py-1.5 text-xs font-semibold font-sans rounded-lg transition-all cursor-pointer ${
                          activeTab === "direct"
                            ? "bg-white text-slate-900 shadow-sm"
                            : "text-slate-500 hover:text-slate-900"
                        }`}
                      >
                        Direct UPI / Bank
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab("pledge")}
                        className={`px-3.5 py-1.5 text-xs font-semibold font-sans rounded-lg transition-all cursor-pointer ${
                          activeTab === "pledge"
                            ? "bg-white text-slate-900 shadow-sm"
                            : "text-slate-500 hover:text-slate-900"
                        }`}
                      >
                        Pledge Form
                      </button>
                    </div>
                  </div>

                  {activeTab === "direct" ? (
                    <div className="space-y-6">
                      {/* Three Core Campaigns visual block */}
                      <div className="grid grid-cols-3 gap-2 sm:gap-3">
                        <div className="group/item relative overflow-hidden rounded-2xl bg-slate-50 border border-slate-100/80 aspect-video sm:aspect-square flex flex-col justify-end p-2.5 sm:p-3.5">
                          <img
                            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=300&auto=format&fit=crop"
                            alt="Provide Education"
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent z-10" />
                          <span className="relative z-20 font-display font-bold text-[10px] sm:text-xs text-white leading-tight">
                            Provide Education
                          </span>
                        </div>

                        <div className="group/item relative overflow-hidden rounded-2xl bg-slate-50 border border-slate-100/80 aspect-video sm:aspect-square flex flex-col justify-end p-2.5 sm:p-3.5">
                          <img
                            src="https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=300&auto=format&fit=crop"
                            alt="Feed the Hungry"
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent z-10" />
                          <span className="relative z-20 font-display font-bold text-[10px] sm:text-xs text-white leading-tight">
                            Feed the Hungry
                          </span>
                        </div>

                        <div className="group/item relative overflow-hidden rounded-2xl bg-slate-50 border border-slate-100/80 aspect-video sm:aspect-square flex flex-col justify-end p-2.5 sm:p-3.5">
                          <img
                            src="https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?q=80&w=300&auto=format&fit=crop"
                            alt="Empower communities"
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent z-10" />
                          <span className="relative z-20 font-display font-bold text-[10px] sm:text-xs text-white leading-tight">
                            Empower Communities
                          </span>
                        </div>
                      </div>

                      {/* Small Act of Kindness Headline */}
                      <div className="text-center py-2 px-4 rounded-2xl bg-amber-50 border border-amber-100/50">
                        <p className="font-display font-extrabold text-amber-800 text-xs sm:text-sm tracking-tight">
                          "Small Act of Kindness Makes a BIG Difference"
                        </p>
                        <p className="font-sans text-[10px] sm:text-[11px] text-amber-700/85 mt-0.5 max-w-md mx-auto">
                          Your donation can provide education, care, and hope to those in need. Help build a brighter future!
                        </p>
                      </div>

                      {/* Payment Details Split columns */}
                      <div className="grid md:grid-cols-12 gap-5 items-stretch">
                        
                        {/* Column 1: Bank Transfer details */}
                        <div className="md:col-span-7 flex flex-col justify-between space-y-4 p-5 bg-slate-50 rounded-2xl border border-slate-100">
                          <div>
                            <div className="flex items-center space-x-2 mb-3">
                              <Landmark className="w-4 h-4 text-emerald-600" />
                              <span className="font-sans font-bold text-xs text-slate-800 uppercase tracking-wider">
                                Direct Bank Transfer
                              </span>
                            </div>

                            <div className="space-y-2">
                              {/* Account Name */}
                              <div>
                                <span className="block font-sans text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                                  Account Name
                                </span>
                                <div className="flex items-center justify-between bg-white px-3 py-1.5 rounded-xl border border-slate-200/60 mt-1">
                                  <span className="font-sans text-xs font-bold text-slate-800">
                                    INAMIGOS FOUNDATION
                                  </span>
                                  <button
                                    onClick={() => handleCopy("INAMIGOS FOUNDATION", "ac_name")}
                                    className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50 cursor-pointer"
                                    title="Copy Account Name"
                                  >
                                    {copiedField === "ac_name" ? (
                                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                                    ) : (
                                      <Copy className="w-3.5 h-3.5" />
                                    )}
                                  </button>
                                </div>
                              </div>

                              {/* Bank Name */}
                              <div>
                                <span className="block font-sans text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                                  Bank Name
                                </span>
                                <div className="flex items-center justify-between bg-white px-3 py-1.5 rounded-xl border border-slate-200/60 mt-1">
                                  <span className="font-sans text-xs font-medium text-slate-800">
                                    ICICI Bank
                                  </span>
                                  <span className="text-[10px] font-sans text-slate-400">Recipient Bank</span>
                                </div>
                              </div>

                              {/* Account Number */}
                              <div>
                                <span className="block font-sans text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                                  Bank Account Number
                                </span>
                                <div className="flex items-center justify-between bg-white px-3 py-1.5 rounded-xl border border-slate-200/60 mt-1">
                                  <span className="font-mono text-xs font-extrabold text-slate-900 tracking-wider">
                                    028205005839
                                  </span>
                                  <button
                                    onClick={() => handleCopy("028205005839", "ac_no")}
                                    className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50 cursor-pointer"
                                    title="Copy Account Number"
                                  >
                                    {copiedField === "ac_no" ? (
                                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                                    ) : (
                                      <Copy className="w-3.5 h-3.5" />
                                    )}
                                  </button>
                                </div>
                              </div>

                              {/* IFSC Code */}
                              <div>
                                <span className="block font-sans text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                                  IFSC Code
                                </span>
                                <div className="flex items-center justify-between bg-white px-3 py-1.5 rounded-xl border border-slate-200/60 mt-1">
                                  <span className="font-mono text-xs font-extrabold text-slate-900 tracking-wider">
                                    ICIC0000282
                                  </span>
                                  <button
                                    onClick={() => handleCopy("ICIC0000282", "ifsc")}
                                    className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50 cursor-pointer"
                                    title="Copy IFSC"
                                  >
                                    {copiedField === "ifsc" ? (
                                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                                    ) : (
                                      <Copy className="w-3.5 h-3.5" />
                                    )}
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100/40 flex items-start space-x-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                            <p className="font-sans text-[9px] text-slate-500 leading-normal">
                              To support, copy these details and initiate an IMPS/NEFT/RTGS transfer inside your bank's app.
                            </p>
                          </div>
                        </div>

                        {/* Column 2: UPI QR Code details */}
                        <div className="md:col-span-5 flex flex-col justify-between items-center text-center p-5 bg-rose-50/20 rounded-2xl border border-rose-100/40">
                          <div className="w-full">
                            <div className="flex items-center justify-center space-x-1.5 mb-3">
                              <QrCode className="w-4 h-4 text-rose-500" />
                              <span className="font-sans font-bold text-xs text-rose-600 uppercase tracking-wider">
                                Instant UPI Scan
                              </span>
                            </div>

                            {/* Dynamically generated scannable UPI QR Code */}
                            <div className="relative aspect-square w-36 h-36 bg-white rounded-2xl border border-slate-100 p-2.5 mx-auto shadow-md shadow-rose-500/5 flex items-center justify-center">
                              <img
                                src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=inamigosfoundation@icici&pn=InAmigos%20Foundation&cu=INR"
                                alt="Direct UPI QR Code Scan for Donation"
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain"
                              />
                            </div>

                            {/* Copyable UPI VPA ID */}
                            <div className="flex items-center justify-center space-x-1.5 mt-3.5 bg-white/90 border border-slate-200/50 px-2 py-1 rounded-xl max-w-full">
                              <span className="font-mono text-[10px] font-extrabold text-slate-800 truncate">
                                inamigosfoundation@icici
                              </span>
                              <button
                                onClick={() => handleCopy("inamigosfoundation@icici", "vpa")}
                                className="p-0.5 text-slate-400 hover:text-slate-600 cursor-pointer flex-shrink-0"
                                title="Copy UPI ID"
                              >
                                {copiedField === "vpa" ? (
                                  <Check className="w-3 h-3 text-emerald-600" />
                                ) : (
                                  <Copy className="w-3 h-3" />
                                )}
                              </button>
                            </div>

                            <div className="flex items-center justify-center space-x-1.5 mt-2.5 text-slate-400 text-[10px] font-sans">
                              <Smartphone className="w-3.5 h-3.5 text-slate-500" />
                              <span>PhonePe, GPay, Paytm</span>
                            </div>
                          </div>

                          <div className="text-[10px] text-slate-400 font-semibold font-sans mt-3.5 bg-slate-50 w-full py-1.5 rounded-lg border border-slate-100">
                            Donate now to make a tangible difference!
                          </div>
                        </div>

                      </div>

                      {/* Social handles block perfectly mirroring the bottom portion of the user's poster */}
                      <div className="border-t border-slate-100 pt-4">
                        <span className="block font-sans text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-2.5 text-center sm:text-left">
                          Our Social Channels & Contact
                        </span>
                        
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                          <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center space-x-2 p-2 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-100 hover:border-slate-200 transition-all text-slate-600 hover:text-blue-600"
                          >
                            <Facebook className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                            <span className="font-sans text-[9px] font-medium truncate">InAmigos InAmigos</span>
                          </a>

                          <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center space-x-2 p-2 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-100 hover:border-slate-200 transition-all text-slate-600 hover:text-pink-600"
                          >
                            <Instagram className="w-3.5 h-3.5 text-pink-600 flex-shrink-0" />
                            <span className="font-sans text-[9px] font-medium truncate">@inamigos</span>
                          </a>

                          <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center space-x-2 p-2 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-100 hover:border-slate-200 transition-all text-slate-600 hover:text-blue-700"
                          >
                            <Linkedin className="w-3.5 h-3.5 text-blue-700 flex-shrink-0" />
                            <span className="font-sans text-[9px] font-medium truncate">InAmigos Foundation</span>
                          </a>

                          <a
                            href="https://twitter.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center space-x-2 p-2 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-100 hover:border-slate-200 transition-all text-slate-600 hover:text-slate-900"
                          >
                            <Twitter className="w-3.5 h-3.5 text-slate-800 flex-shrink-0" />
                            <span className="font-sans text-[9px] font-medium truncate">@InamigosF</span>
                          </a>

                          <a
                            href="mailto:inamigosfoundation@gmail.com"
                            className="flex items-center space-x-2 p-2 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-100 hover:border-slate-200 transition-all text-slate-600 hover:text-rose-600 col-span-2 sm:col-span-1"
                          >
                            <Mail className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                            <span className="font-sans text-[9px] font-medium truncate">inamigosfoundation@gmail.com</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* The simulated pledge form */
                    <form onSubmit={handleSubmit} className="space-y-4">
                      
                      {/* Amount selector */}
                      <div>
                        <label className="block font-sans text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Select Contribution Amount (INR)
                        </label>
                        <div className="grid grid-cols-4 gap-2">
                          {predefinedAmounts.map((amt) => (
                            <button
                              key={amt}
                              type="button"
                              onClick={() => setPledgeData({ ...pledgeData, amount: amt })}
                              className={`py-2 rounded-xl border text-sm font-semibold font-sans transition-all cursor-pointer ${
                                pledgeData.amount === amt
                                  ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-600/10"
                                  : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                              }`}
                            >
                              ₹{amt}
                            </button>
                          ))}
                        </div>

                        {/* Custom amount trigger */}
                        <button
                          type="button"
                          onClick={() => setPledgeData({ ...pledgeData, amount: "custom" })}
                          className={`w-full py-2.5 rounded-xl border text-sm font-semibold font-sans transition-all mt-2 cursor-pointer ${
                            pledgeData.amount === "custom"
                              ? "bg-blue-600 border-blue-600 text-white"
                              : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                          }`}
                        >
                          Custom Amount
                        </button>

                        {pledgeData.amount === "custom" && (
                          <div className="relative mt-2">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-4 font-sans text-sm font-bold text-slate-400">
                              ₹
                            </span>
                            <input
                              type="number"
                              required
                              placeholder="Enter amount"
                              value={pledgeData.customAmount}
                              onChange={(e) => setPledgeData({ ...pledgeData, customAmount: e.target.value })}
                              className="w-full pl-8 pr-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 font-sans text-sm"
                            />
                          </div>
                        )}
                      </div>

                      {/* Support Pillar */}
                      <div>
                        <label className="block font-sans text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Cause to Support
                        </label>
                        <select
                          value={pledgeData.pillar}
                          onChange={(e) => setPledgeData({ ...pledgeData, pillar: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-sans text-sm transition-all bg-slate-50/50 cursor-pointer"
                        >
                          <option value="General Welfare">General Welfare (Where needed most)</option>
                          <option value="Project Vidya">Project Vidya (Children's Education)</option>
                          <option value="Green Canopy">Green Canopy (Trees & Ecology)</option>
                          <option value="Sanjeevani Blood Campaign">Sanjeevani Blood Campaign (Healthcare)</option>
                          <option value="Annapurna Meals">Annapurna Meals (Food Distribution)</option>
                          <option value="Project Shakti">Project Shakti (Women Empowerment)</option>
                        </select>
                      </div>

                      {/* User Info */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-sans text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                            Your Name
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Jane Doe"
                            value={pledgeData.name}
                            onChange={(e) => setPledgeData({ ...pledgeData, name: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-sans text-sm transition-all bg-slate-50/50"
                          />
                        </div>
                        <div>
                          <label className="block font-sans text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                            Email Address
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="jane@example.com"
                            value={pledgeData.email}
                            onChange={(e) => setPledgeData({ ...pledgeData, email: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-sans text-sm transition-all bg-slate-50/50"
                          />
                        </div>
                      </div>

                      {/* Payment Gate Disclaimer */}
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-start space-x-3 mt-2">
                        <CreditCard className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                        <p className="font-sans text-xs text-slate-500 leading-normal">
                          This is a simulated secure sandbox donation portal. Tax benefits certificates under 80G will be mailed to your registered email.
                        </p>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-sans font-bold text-sm rounded-xl shadow-lg shadow-blue-600/15 hover:shadow-blue-600/25 transition-all flex items-center justify-center space-x-2 cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Preparing secure transfer...</span>
                          </>
                        ) : (
                          <>
                            <span>Pledge ₹{finalAmountDisplay || "0"} Support</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              ) : (
                <div className="text-center py-6">
                  {/* Success Screen */}
                  <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 fill-blue-500/10" />
                  </div>

                  <h3 className="font-display font-bold text-2xl text-slate-950 mb-2">
                    Heartfelt Thanks!
                  </h3>
                  
                  <p className="font-sans text-sm text-slate-500 mb-6 max-w-sm mx-auto">
                    Thank you, <strong className="text-slate-800">{pledgeData.name}</strong>, for pledging a kind support of <strong className="text-blue-600">₹{finalAmountDisplay}</strong> to support <strong className="text-slate-800">{pledgeData.pillar}</strong>.
                  </p>

                  {/* Receipt Display card */}
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 text-left max-w-sm mx-auto space-y-3 mb-6">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                      <div className="flex items-center space-x-1.5">
                        <Landmark className="w-4 h-4 text-blue-600" />
                        <span className="font-sans font-bold text-xs text-slate-800">
                          InAmigos Foundation
                        </span>
                      </div>
                      <span className="font-mono text-[9px] font-bold text-slate-400">
                        RECEIPT #IA-8374
                      </span>
                    </div>

                    <div className="flex justify-between text-xs font-sans">
                      <span className="text-slate-500">Donor Name</span>
                      <span className="font-semibold text-slate-800">{pledgeData.name}</span>
                    </div>

                    <div className="flex justify-between text-xs font-sans">
                      <span className="text-slate-500">Campaign Cause</span>
                      <span className="font-semibold text-slate-800 truncate max-w-[180px]">{pledgeData.pillar}</span>
                    </div>

                    <div className="flex justify-between text-xs font-sans pt-2 border-t border-dashed border-slate-200">
                      <span className="font-bold text-slate-800">Total Contribution</span>
                      <span className="font-extrabold text-blue-600 text-sm">₹{finalAmountDisplay} INR</span>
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
