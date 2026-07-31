import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Cloud, GitBranch, Award } from 'lucide-react';
import { achievementsTrajectory } from '../data/portfolioData';

const iconMap = {
  Terminal: Terminal,
  Cloud: Cloud,
  GitBranch: GitBranch,
  Award: Award
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 relative overflow-hidden bg-[#09090B] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            Technical Growth
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F9FAFB] tracking-tight">
            Continuous Learning & Growth
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-400 max-w-xl">
            A focused trajectory of daily practical engineering, open-source work, and community learning.
          </p>
        </div>

        {/* 4 Clean Modern Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievementsTrajectory.map((item, idx) => {
            const Icon = iconMap[item.icon] || Award;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="glass-card glass-card-hover rounded-2xl p-5 border border-white/10 flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-3">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="text-sm font-bold text-white tracking-tight mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
