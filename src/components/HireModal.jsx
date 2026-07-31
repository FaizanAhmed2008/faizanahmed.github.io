import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, ArrowRight, ArrowLeft, Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { servicesData } from '../data/portfolioData';

export default function HireModal({ isOpen, onClose, initialService }) {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState(
    initialService ? [initialService] : ['Linux Administration & Hardening']
  );
  const [timeline, setTimeline] = useState('1-2 Weeks (Urgent)');
  const [budget, setBudget] = useState('$3,000 - $5,000');
  const [clientInfo, setClientInfo] = useState({ name: '', email: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const toggleService = (title) => {
    if (selectedServices.includes(title)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter((s) => s !== title));
      }
    } else {
      setSelectedServices([...selectedServices, title]);
    }
  };

  const handleFinish = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setStep(1);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetAndClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-[#111827] border border-white/10 rounded-3xl shadow-2xl overflow-hidden z-10 p-6 sm:p-8"
        >
          {/* Close Button */}
          <button
            onClick={resetAndClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white">Proposal Request Received!</h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                Thank you, <strong className="text-white">{clientInfo.name}</strong>. I will review your project scope and send a customized proposal to <strong className="text-white">{clientInfo.email}</strong> within 12 hours.
              </p>
              <button
                onClick={resetAndClose}
                className="px-6 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-semibold"
              >
                Done
              </button>
            </div>
          ) : (
            <div>
              {/* Header Step Counter */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-400" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    Interactive Scope Builder
                  </span>
                </div>
                <div className="text-xs font-mono text-slate-400">
                  Step {step} of 3
                </div>
              </div>

              {/* STEP 1: Select Services */}
              {step === 1 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-white">What services do you require?</h3>
                  <p className="text-xs text-slate-400">Select all that apply for your upcoming engagement.</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-60 overflow-y-auto pr-1">
                    {servicesData.map((s) => {
                      const isSelected = selectedServices.includes(s.title);
                      return (
                        <div
                          key={s.id}
                          onClick={() => toggleService(s.title)}
                          className={`p-3 rounded-2xl border text-xs font-semibold cursor-pointer transition-all flex items-center justify-between ${
                            isSelected
                              ? 'bg-blue-600/20 border-blue-500 text-white'
                              : 'bg-slate-900 border-white/5 text-slate-300 hover:border-white/20'
                          }`}
                        >
                          <span className="line-clamp-1">{s.title}</span>
                          {isSelected && <Check className="w-4 h-4 text-blue-400 shrink-0" />}
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      onClick={() => setStep(2)}
                      className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-2"
                    >
                      <span>Next: Timeline & Budget</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Timeline & Budget */}
              {step === 2 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white">Timeline & Estimated Budget</h3>
                  
                  {/* Timeline Selection */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Target Completion Timeline
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['1-2 Weeks (Urgent)', '2-4 Weeks', '1-2 Months'].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTimeline(t)}
                          className={`p-3 rounded-xl border text-xs font-semibold transition-all ${
                            timeline === t
                              ? 'bg-blue-600/20 border-blue-500 text-white'
                              : 'bg-slate-900 border-white/5 text-slate-300'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget Selection */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Target Budget Range
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {['$1,000 - $3,000', '$3,000 - $5,000', '$5,000 - $10,000', '$10,000+ Enterprise'].map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBudget(b)}
                          className={`p-3 rounded-xl border text-xs font-semibold transition-all ${
                            budget === b
                              ? 'bg-blue-600/20 border-blue-500 text-white'
                              : 'bg-slate-900 border-white/5 text-slate-300'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button
                      onClick={() => setStep(1)}
                      className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white flex items-center gap-1"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-2"
                    >
                      <span>Next: Contact Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Contact Info */}
              {step === 3 && (
                <form onSubmit={handleFinish} className="space-y-4">
                  <h3 className="text-xl font-bold text-white">Where should I send the proposal?</h3>
                  
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Rivera"
                      value={clientInfo.name}
                      onChange={(e) => setClientInfo({ ...clientInfo, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white text-sm focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={clientInfo.email}
                      onChange={(e) => setClientInfo({ ...clientInfo, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white text-sm focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Any specific repositories, AWS services, or current pain points..."
                      value={clientInfo.notes}
                      onChange={(e) => setClientInfo({ ...clientInfo, notes: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white text-sm focus:outline-none focus:border-blue-500 resize-none"
                    />
                  </div>

                  <div className="pt-4 flex justify-between items-center">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white flex items-center gap-1"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-semibold shadow-lg shadow-blue-500/25 flex items-center gap-2"
                    >
                      <span>Submit Proposal Request</span>
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}

            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
