import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ExternalLink, 
  Github, 
  Layers, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight,
  Maximize2
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';

export default function Projects({ onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Cloud & Infrastructure', 'Security & Networking', 'Web Development', 'Systems & Automation'];

  const filteredProjects = selectedCategory === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-white/5">
      
      {/* Background glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            Featured Work & Case Studies
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            High-Impact Client Projects
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-2xl">
            Each project represents real-world business challenges solved through robust architecture, automated pipelines, and high-performance engineering.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                  : 'bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {/* Large Thumbnail Header */}
                  <div className="relative aspect-16/9 overflow-hidden bg-slate-900 border-b border-white/10">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-90 contrast-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-transparent opacity-90" />
                    
                    {/* Category Pill */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-[11px] font-semibold text-white bg-slate-950/80 backdrop-blur-md border border-white/10 shadow-md">
                        {project.category}
                      </span>
                    </div>

                    {/* Quick Expand Case Study Trigger */}
                    <button
                      onClick={() => onSelectProject(project)}
                      className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-slate-300 hover:text-white hover:bg-blue-600 transition-all shadow-md"
                      title="View Full Case Study"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-8 space-y-6">
                    
                    {/* Title */}
                    <div>
                      <h3 
                        onClick={() => onSelectProject(project)}
                        className="text-xl sm:text-2xl font-bold text-white tracking-tight cursor-pointer hover:text-blue-400 transition-colors"
                      >
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </div>

                    {/* Problem & Solution Breakdown */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      
                      {/* Problem */}
                      <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-white/5">
                        <div className="flex items-center gap-1.5 font-bold text-amber-400 mb-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>The Challenge</span>
                        </div>
                        <p className="text-slate-300 line-clamp-3 leading-normal">
                          {project.problem}
                        </p>
                      </div>

                      {/* Solution */}
                      <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-white/5">
                        <div className="flex items-center gap-1.5 font-bold text-emerald-400 mb-1">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span>The Solution</span>
                        </div>
                        <p className="text-slate-300 line-clamp-3 leading-normal">
                          {project.solution}
                        </p>
                      </div>

                    </div>

                    {/* Key Measurable Results */}
                    <div className="space-y-1.5 pt-2">
                      <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                        <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
                        <span>Key Deliverable Impact:</span>
                      </div>
                      <div className="grid grid-cols-1 gap-1">
                        {project.results.map((res, rIdx) => (
                          <div key={rIdx} className="flex items-center gap-2 text-xs font-medium text-slate-200">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                            <span>{res}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tech Stack Tags */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-md bg-slate-900 border border-white/5 text-[11px] font-mono text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="p-6 sm:p-8 pt-0 flex items-center justify-between gap-4 border-t border-white/5 mt-4">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 group/btn"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>

                  <div className="flex items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                      title="GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-500/20 transition-all"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
