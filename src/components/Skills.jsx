import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Server, 
  Cloud, 
  Layers, 
  Code2, 
  Network, 
  ShieldCheck, 
  Wrench, 
  CheckCircle2, 
  Sparkles,
  Terminal,
  Box,
  Cpu
} from 'lucide-react';
import { skillsData, techStackIcons } from '../data/portfolioData';

const iconMap = {
  "Operating Systems": Server,
  "Cloud": Cloud,
  "DevOps": Layers,
  "Development": Code2,
  "Networking": Network,
  "Security": ShieldCheck,
  "Tools": Wrench
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...skillsData.map(s => s.category)];

  const filteredData = selectedCategory === 'All'
    ? skillsData
    : skillsData.filter(s => s.category === selectedCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            Skills & Technical Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Technical Skillset Matrix
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-2xl">
            Cleanly structured skills across operating systems, cloud providers, container orchestration, web development, networking, and security auditing.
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

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          <AnimatePresence mode="popLayout">
            {filteredData.map((group) => {
              const Icon = iconMap[group.category] || Wrench;
              return (
                <motion.div
                  key={group.category}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between border border-white/10"
                >
                  <div>
                    {/* Title */}
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                          <Icon className="w-4.5 h-4.5" />
                        </div>
                        <h3 className="text-lg font-bold text-white tracking-tight">{group.category}</h3>
                      </div>
                      <span className="text-[11px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-white/5">
                        {group.items.length} items
                      </span>
                    </div>

                    {/* Skill Tags Grid */}
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item, iIdx) => (
                        <span
                          key={iIdx}
                          className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-white/10 text-xs font-mono text-slate-200 hover:border-blue-500/40 hover:text-blue-300 transition-colors"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* TECH STACK GRID */}
        <div className="pt-10 border-t border-white/10">
          <div className="text-center mb-8">
            <h3 className="text-xl font-bold text-white tracking-tight">Tech Stack Overview</h3>
            <p className="text-xs text-slate-400 mt-1">Tools & technologies used daily for engineering tasks.</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {techStackIcons.map((tech, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 rounded-xl glass-card bg-slate-900/80 border border-white/10 text-xs font-semibold text-slate-200 flex items-center gap-2 shadow-sm"
              >
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span>{tech}</span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
