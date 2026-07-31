import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Layers, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight,
  Maximize2,
  Server,
  Cloud,
  Box,
  Lock,
  Terminal
} from 'lucide-react';
import { showcaseProjects } from '../data/portfolioData';

const projectIconMap = {
  "proj-1": Layers,
  "proj-2": Cloud,
  "proj-3": Box,
  "proj-4": Lock,
  "proj-5": Terminal
};

export default function Projects({ onSelectProject }) {
  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-white/5">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            Showcase Projects & Architecture
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Portfolio Showcase Projects
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-2xl">
            Hands-on technical projects demonstrating production-ready Kubernetes setups, secure AWS cloud architecture, container platforms, server hardening, and automation scripts.
          </p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {showcaseProjects.map((project, idx) => {
            const Icon = projectIconMap[project.id] || Server;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between group border border-white/10"
              >
                <div className="space-y-6">
                  
                  {/* Header: Icon & Title */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono text-blue-400 uppercase tracking-wider">Showcase Project #{idx + 1}</span>
                        <h3 
                          onClick={() => onSelectProject(project)}
                          className="text-xl font-bold text-white tracking-tight cursor-pointer hover:text-blue-400 transition-colors mt-0.5"
                        >
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectProject(project)}
                      className="p-2 rounded-full bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:bg-blue-600 transition-all shrink-0"
                      title="View Full Case Study"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Overview Paragraph */}
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {project.overview}
                  </p>

                  {/* Problem & Solution Breakdown */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    
                    {/* Problem */}
                    <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-amber-500/20 space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-amber-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>The Challenge</span>
                      </div>
                      <p className="text-slate-300 leading-normal">
                        {project.problem}
                      </p>
                    </div>

                    {/* Solution */}
                    <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-emerald-500/20 space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>The Solution</span>
                      </div>
                      <p className="text-slate-300 leading-normal">
                        {project.solution}
                      </p>
                    </div>

                  </div>

                  {/* Key Features List */}
                  <div className="space-y-1.5 pt-2">
                    <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
                      <span>Key Technical Highlights:</span>
                    </div>
                    <div className="space-y-1">
                      {project.keyFeatures.slice(0, 3).map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2 text-xs font-medium text-slate-200">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div>
                          <span className="line-clamp-1">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.techStack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-md bg-slate-900 border border-white/5 text-[11px] font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>

                {/* Footer Action */}
                <div className="pt-6 border-t border-white/5 mt-6 flex items-center justify-between">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 group/btn"
                  >
                    <span>Read Full Case Study Details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
