import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  FileText, 
  Sparkles, 
  ShieldCheck, 
  Server, 
  Cloud, 
  CheckCircle2,
  ChevronDown
} from 'lucide-react';
import { personalInfo, metricsData } from '../data/portfolioData';

export default function Hero({ onOpenHireModal, onOpenResumeModal }) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden">
      
      {/* Subtle Elegant Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-blue-600/10 via-indigo-600/10 to-transparent blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/5 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Content (Left 7 Cols) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col space-y-6 text-left"
          >
            {/* Status Pill */}
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/60 border border-blue-500/20 text-xs font-semibold text-blue-300 shadow-sm backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                {personalInfo.subtitle}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
              Engineered for{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-300 to-blue-500">
                Reliability.
              </span>
              <br />
              Built for Growth.
            </h1>

            {/* Intro Paragraph */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-normal leading-relaxed">
              Hi, I'm <strong className="text-white font-semibold">{personalInfo.name}</strong>. {personalInfo.bio}
            </p>

            {/* Key Trust Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
                <span>99.99% Uptime Guarantee</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <Server className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>60+ Cloud Deployments</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <Cloud className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>AWS & Linux Certified</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              {/* Hire Me Button */}
              <button
                onClick={onOpenHireModal}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 text-white font-semibold text-sm shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 group"
              >
                <Sparkles className="w-4 h-4 text-blue-200 group-hover:rotate-12 transition-transform" />
                <span>Hire Me</span>
                <ArrowRight className="w-4 h-4 text-white/80 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* View Projects Button */}
              <a
                href="#projects"
                className="px-6 py-3.5 rounded-xl bg-[#111827] border border-white/10 hover:border-white/20 text-slate-200 font-semibold text-sm hover:bg-white/5 hover:text-white transition-all shadow-sm"
              >
                View Projects
              </a>

              {/* Download Resume Button */}
              <button
                onClick={onOpenResumeModal}
                className="px-5 py-3.5 rounded-xl text-slate-400 hover:text-white text-sm font-medium flex items-center gap-2 hover:bg-white/5 transition-all"
              >
                <FileText className="w-4 h-4 text-slate-400" />
                <span>Resume</span>
              </button>
            </div>

          </motion.div>

          {/* Profile & Live Status Card (Right 5 Cols) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              
              {/* Premium Glass Card Container */}
              <div className="glass-card rounded-3xl p-6 relative overflow-hidden shadow-2xl">
                
                {/* Header Badge */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                    <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Freelance Availability</span>
                  </div>
                  <span className="text-[11px] font-medium text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">
                    Q3 / Q4 2026
                  </span>
                </div>

                {/* Profile Avatar / Mock Visual */}
                <div className="relative mb-6 rounded-2xl overflow-hidden bg-slate-900 border border-white/10 aspect-4/3 group">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80" 
                    alt="Faizan Ahmed" 
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 filter brightness-95 contrast-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent opacity-80" />
                  
                  {/* Floating Overlay Badge */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl glass-card bg-slate-950/80 backdrop-blur-md border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-white">Faizan Ahmed</div>
                      <div className="text-[11px] text-slate-400">Senior Systems Architect</div>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-medium bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      <CheckCircle2 className="w-3 h-3" /> Verified
                    </div>
                  </div>
                </div>

                {/* Metrics Grid inside Card */}
                <div className="grid grid-cols-2 gap-3">
                  {metricsData.slice(0, 4).map((metric, idx) => (
                    <div 
                      key={idx} 
                      className="p-3 rounded-xl bg-slate-900/60 border border-white/5 hover:border-blue-500/30 transition-colors"
                    >
                      <div className="text-xl font-extrabold text-white tracking-tight font-display">{metric.value}</div>
                      <div className="text-[11px] font-medium text-slate-400">{metric.label}</div>
                    </div>
                  ))}
                </div>

              </div>

            </div>
          </motion.div>

        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400 text-xs font-medium opacity-60 hover:opacity-100 transition-opacity">
        <span>Scroll to explore</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </div>

    </section>
  );
}
