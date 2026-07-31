import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  FileText, 
  Sparkles, 
  ShieldCheck, 
  Server, 
  Cloud, 
  Layers, 
  Box, 
  Zap, 
  RefreshCw 
} from 'lucide-react';
import { personalInfo, trustCards } from '../data/portfolioData';
import wobbuffetImg from '../assets/images/wobbuffet.png';

const trustIconMap = {
  "Linux Focused": Server,
  "Cloud Infrastructure": Cloud,
  "DevOps Workflows": Layers,
  "Security First": ShieldCheck,
  "Docker & Kubernetes": Box,
  "AWS Deployment": Cloud,
  "Zero Downtime Deployments": RefreshCw,
  "Automation Ready": Zap
};

export default function Hero({ onOpenHireModal }) {
  const [imgError, setImgError] = useState(false);

  const resumePdfPath = "./assets/resume/Faizan_Ahmed_Resume.pdf";

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center pt-28 sm:pt-32 pb-16 sm:pb-20 overflow-hidden">
      
      {/* Ambient Smooth Glow Highlights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[350px] sm:w-[700px] h-[350px] sm:h-[500px] bg-gradient-to-tr from-blue-600/10 via-indigo-600/10 to-transparent blur-[100px] sm:blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-72 sm:w-96 h-72 sm:h-96 bg-blue-500/5 blur-[80px] sm:blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Main Content (Left 7 Cols) */}
          <motion.div 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col space-y-5 sm:space-y-6 text-left"
          >
            {/* Headline Pill */}
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/60 border border-blue-500/20 text-xs font-semibold text-blue-300 shadow-sm backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                {personalInfo.headline}
              </span>
            </div>

            {/* Main Name & Title */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#F9FAFB] tracking-tight leading-[1.15]">
              Hi, I'm{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-300 to-blue-500">
                {personalInfo.name}
              </span>
            </h1>

            {/* Tagline */}
            <p className="text-base sm:text-xl text-slate-200 font-medium leading-relaxed max-w-2xl">
              {personalInfo.tagline}
            </p>

            {/* Bio summary */}
            <p className="text-xs sm:text-base text-slate-400 leading-relaxed max-w-2xl">
              {personalInfo.bio}
            </p>

            {/* CTA Buttons (Download Resume PDF, Hire Me, View Projects) */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2 sm:pt-4">
              {/* Direct Download Resume PDF Button */}
              <a
                href={resumePdfPath}
                download="Faizan_Ahmed_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 text-white font-semibold text-xs sm:text-sm shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 group"
              >
                <FileText className="w-4 h-4 text-blue-200" />
                <span>Download Resume</span>
              </a>

              {/* Hire Me */}
              <button
                onClick={onOpenHireModal}
                className="px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-[#111827] border border-white/10 hover:border-blue-500/40 text-white font-semibold text-xs sm:text-sm hover:bg-white/5 transition-all shadow-sm flex items-center gap-2 group"
              >
                <Sparkles className="w-4 h-4 text-blue-400 group-hover:rotate-12 transition-transform" />
                <span>Hire Me</span>
              </button>

              {/* View Projects */}
              <a
                href="#projects"
                className="px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl text-slate-300 hover:text-white text-xs sm:text-sm font-medium flex items-center gap-2 hover:bg-white/5 transition-all"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </a>
            </div>

          </motion.div>

          {/* Right Side: Wobbuffet Image Component (Right 5 Cols) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-xs sm:max-w-sm lg:max-w-none">
              
              {/* Premium Glass Container for Image */}
              <div className="glass-card rounded-3xl p-5 sm:p-6 relative overflow-hidden shadow-2xl flex flex-col items-center justify-center min-h-[320px] sm:min-h-[380px] border border-white/10">
                
                <div className="w-full flex items-center justify-between pb-3.5 mb-3.5 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                    <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Linux & DevOps Engineer</span>
                  </div>
                  <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    Active & Available
                  </span>
                </div>

                {/* Wobbuffet Image Component */}
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-slate-900/60 border border-white/10 flex items-center justify-center p-4 group">
                  {!imgError ? (
                    <img 
                      src={wobbuffetImg} 
                      alt="Wobbuffet"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-contain filter drop-shadow-[0_10px_25px_rgba(59,130,246,0.35)] group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center p-6 space-y-3">
                      <div className="w-16 sm:w-20 h-16 sm:h-20 rounded-2xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
                        <Server className="w-8 sm:w-10 h-8 sm:h-10" />
                      </div>
                      <div className="text-xs font-mono text-slate-300">Wobbuffet.png</div>
                    </div>
                  )}
                </div>

                <div className="w-full mt-3.5 p-3 rounded-xl glass-card bg-slate-950/80 border border-white/10 flex items-center justify-between text-xs text-slate-300">
                  <span className="font-semibold text-white">Faizan Ahmed</span>
                  <span className="text-blue-400 font-mono text-[11px]">Linux • AWS • K8s</span>
                </div>

              </div>

            </div>
          </motion.div>

        </div>

        {/* TRUST SECTION GRID */}
        <div className="mt-16 sm:mt-20 pt-8 sm:pt-10 border-t border-white/10">
          <div className="text-center mb-6 sm:mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
              Core Technical Foundations
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
            {trustCards.map((card, idx) => {
              const Icon = trustIconMap[card.title] || ShieldCheck;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="glass-card glass-card-hover rounded-2xl p-4 flex flex-col items-start border border-white/10 hover:border-blue-500/30 transition-all"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-3 text-blue-400">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-white tracking-tight">{card.title}</h3>
                  <p className="text-xs text-slate-400 mt-1 leading-snug">{card.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>

    </section>
  );
}
