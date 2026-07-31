import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, 
  Cloud, 
  Code2, 
  Network, 
  Server, 
  Wrench, 
  CheckCircle2, 
  Sparkles 
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

const categoryIconMap = {
  ShieldCheck: ShieldCheck,
  Cloud: Cloud,
  Code2: Code2,
  Network: Network,
  Server: Server,
  Wrench: Wrench,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredCategories = selectedCategory === 'all' 
    ? skillCategories 
    : skillCategories.filter(cat => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            Technical Stack & Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Comprehensive Engineering Skills
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-2xl">
            Battle-tested across production Linux environments, AWS cloud deployments, microservices architecture, and modern full-stack web applications.
          </p>
        </div>

        {/* Category Tab Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 overflow-x-auto">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            All Skills
          </button>
          {skillCategories.map((cat) => {
            const Icon = categoryIconMap[cat.icon] || Code2;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                    : 'bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((cat) => {
              const Icon = categoryIconMap[cat.icon] || Code2;
              return (
                <motion.div
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between"
                >
                  <div>
                    {/* Category Title */}
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                          <Icon className="w-4 h-4 text-blue-400" />
                        </div>
                        <h3 className="text-lg font-bold text-white tracking-tight">{cat.name}</h3>
                      </div>
                      <span className="text-[11px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-white/5">
                        {cat.skills.length} competencies
                      </span>
                    </div>

                    {/* Skill Items list */}
                    <div className="space-y-4">
                      {cat.skills.map((skill, sIdx) => (
                        <div key={sIdx} className="group/item">
                          <div className="flex items-center justify-between text-xs font-semibold mb-1">
                            <span className="text-slate-200 group-hover/item:text-blue-400 transition-colors">
                              {skill.name}
                            </span>
                            <span className="text-slate-400 font-mono">{skill.level}%</span>
                          </div>
                          
                          {/* Progress Bar */}
                          <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/5 mb-1">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.8, delay: sIdx * 0.1 }}
                              className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                            />
                          </div>

                          {/* Skill detail footnote */}
                          <p className="text-[11px] text-slate-400 line-clamp-1 group-hover/item:line-clamp-none transition-all">
                            {skill.detail}
                          </p>
                        </div>
                      ))}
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
