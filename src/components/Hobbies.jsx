import React from 'react';
import { motion } from 'framer-motion';
import { 
  Server, 
  Shield, 
  GitBranch, 
  Cpu, 
  Smartphone, 
  Terminal, 
  Heart,
  HardDrive
} from 'lucide-react';
import { hobbiesData } from '../data/portfolioData';

const iconMap = {
  Server: Server,
  Shield: Shield,
  GitBranch: GitBranch,
  Cpu: Cpu,
  Smartphone: Smartphone,
  Terminal: Terminal
};

export default function Hobbies() {
  return (
    <section id="hobbies" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            Personal Engineering & Passion Projects
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Hobbies & Tech Pursuits
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-2xl">
            My passion for technology extends far beyond working hours into homelab exploration, security research, and open-source software.
          </p>
        </div>

        {/* Hobbies Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hobbiesData.map((hobby, idx) => {
            const Icon = iconMap[hobby.icon] || HardDrive;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="text-base font-bold text-white tracking-tight mb-2">
                    {hobby.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {hobby.description}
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
