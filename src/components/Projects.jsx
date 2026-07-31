import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, 
  ExternalLink, 
  Award, 
  AlertCircle, 
  CheckCircle2, 
  BookOpen, 
  Maximize2, 
  ArrowRight,
  Server,
  Cloud,
  Box,
  Layers,
  Terminal,
  ShieldCheck
} from 'lucide-react';
import { realHandsOnProjects } from '../data/portfolioData';

const projectIconMap = {
  "hands-on-1": Server,
  "hands-on-2": Box,
  "hands-on-3": Cloud,
  "hands-on-4": Layers,
  "hands-on-5": Terminal,
  "hands-on-6": ShieldCheck
};

export default function Projects({ onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Self Hosted Infrastructure', 'DevOps', 'Cloud Engineering', 'Kubernetes', 'Automation', 'Application Security'];

  const filteredProjects = selectedCategory === 'All'
    ? realHandsOnProjects
    : realHandsOnProjects.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-white/5">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            Hands-On Projects
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F9FAFB] tracking-tight">
            Practical Engineering Projects
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-2xl">
            Real hands-on projects built for learning and practical experience across Linux administration, Docker containerization, AWS cloud, Kubernetes, automation scripts, and API security labs.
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

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const Icon = projectIconMap[project.id] || Server;
              const hasGithub = project.githubUrl && project.githubUrl.trim() !== '';
              const hasLive = project.liveUrl && project.liveUrl.trim() !== '';
              const hasCert = project.certificateUrl && project.certificateUrl.trim() !== '';

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between group border border-white/10"
                >
                  <div className="space-y-6">
                    
                    {/* Header: Category, Icon, Title */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all shrink-0">
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-[11px] font-mono text-blue-400 uppercase tracking-wider">{project.category}</span>
                          <h3 
                            onClick={() => onSelectProject(project)}
                            className="text-xl font-bold text-[#F9FAFB] tracking-tight cursor-pointer hover:text-blue-400 transition-colors mt-0.5"
                          >
                            {project.title}
                          </h3>
                        </div>
                      </div>

                      <button
                        onClick={() => onSelectProject(project)}
                        className="p-2 rounded-full bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:bg-blue-600 transition-all shrink-0"
                        title="View Full Details"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Short Description */}
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Challenge Block */}
                    {project.challenge && (
                      <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-amber-500/20 space-y-1 text-xs">
                        <div className="flex items-center gap-1.5 font-bold text-amber-400">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>The Challenge</span>
                        </div>
                        <p className="text-slate-300 leading-normal">
                          {project.challenge}
                        </p>
                      </div>
                    )}

                    {/* What I Built Highlights */}
                    <div className="space-y-1.5 pt-1">
                      <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                        <span>What I Built:</span>
                      </div>
                      <div className="space-y-1">
                        {project.whatIBuilt.slice(0, 3).map((item, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-2 text-xs text-slate-300">
                            <span className="text-blue-400 font-bold">•</span>
                            <span className="line-clamp-1">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Key Learnings */}
                    <div className="space-y-1.5 pt-1">
                      <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Key Learnings:</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.keyLearnings.map((learning, lIdx) => (
                          <span key={lIdx} className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-300 font-medium">
                            {learning}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Clean Tech Stack Badges */}
                    <div className="pt-2">
                      <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Technologies Used</div>
                      <div className="flex flex-wrap gap-1.5">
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

                  {/* Card Action Footer Buttons */}
                  <div className="pt-6 border-t border-white/5 mt-6 flex flex-wrap items-center justify-between gap-3">
                    
                    <button
                      onClick={() => onSelectProject(project)}
                      className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 group/btn"
                    >
                      <span>View Project Details</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>

                    <div className="flex items-center gap-2">
                      {/* GitHub Repository Button (Hides automatically if URL is empty) */}
                      {hasGithub && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors text-xs font-semibold"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}

                      {/* Live Demo Button (Hides automatically if URL is empty) */}
                      {hasLive && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-all"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {/* Certificate Button (Hides automatically if URL is empty) */}
                      {hasCert && (
                        <a
                          href={project.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md transition-all"
                        >
                          <Award className="w-3.5 h-3.5" />
                          <span>View Certificate</span>
                        </a>
                      )}
                    </div>

                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
