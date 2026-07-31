import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, ShieldCheck, Mail, MapPin } from 'lucide-react';
import { personalInfo, coreExpertise, skillsData } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const resumePdfPath = "./assets/resume/Faizan_Ahmed_Resume.pdf";

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-[#111827] border border-white/10 rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col my-6"
        >
          {/* Header Action Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#09090B]/80 backdrop-blur-md sticky top-0 z-20">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">Executive Resume PDF</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={resumePdfPath}
                download="Faizan_Ahmed_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Resume PDF</span>
              </a>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full bg-slate-900 border border-white/10 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Printable Resume Content */}
          <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-[#09090B] text-slate-200 text-xs sm:text-sm leading-relaxed font-sans">
            
            {/* Header / Bio */}
            <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row justify-between items-start gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{personalInfo.name}</h1>
                <p className="text-sm font-semibold text-blue-400 mt-1">{personalInfo.headline}</p>
                <p className="text-xs text-slate-400 mt-2 max-w-xl">{personalInfo.tagline}</p>
              </div>

              <div className="space-y-1 text-xs text-slate-400 shrink-0">
                <div className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-blue-400" />
                  <span>{personalInfo.email}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{personalInfo.location}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Available for Freelance Engagements</span>
                </div>
              </div>
            </div>

            {/* Core Competencies Matrix */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-white/10 pb-1.5 mb-3">
                Technical Skillset Matrix
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {skillsData.map((cat, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-900/60 border border-white/5">
                    <div className="font-bold text-white text-xs mb-1">{cat.category}</div>
                    <div className="text-[11px] text-slate-400">
                      {cat.items.join(', ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Expertise Areas */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-white/10 pb-1.5 mb-4">
                Core Specializations
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {coreExpertise.map((item, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-900/60 border border-white/5">
                    <div className="font-bold text-white">{item.title}</div>
                    <div className="text-slate-400 mt-0.5">{item.description}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
