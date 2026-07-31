import React from 'react';
import { motion } from 'framer-motion';
import { 
  Server, 
  Shield, 
  GitBranch, 
  Cpu, 
  Smartphone, 
  Terminal, 
  Flame, 
  Gamepad2, 
  Sparkles, 
  BookOpen,
  HardDrive
} from 'lucide-react';
import { hobbiesList } from '../data/portfolioData';

const hobbyIconMap = {
  "Linux": Server,
  "Self Hosting": HardDrive,
  "Cyber Security": Shield,
  "Open Source": GitBranch,
  "Automation": Terminal,
  "Hardware Troubleshooting": Cpu,
  "Android Modding": Smartphone,
  "Cooking": Flame,
  "Gaming": Gamepad2,
  "Pokémon": Sparkles,
  "Learning New Technologies": BookOpen
};

export default function Hobbies() {
  return (
    <section id="hobbies" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            Personal Interests & Pursuits
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Hobbies & Interests
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-2xl">
            Passions that keep me curious, creative, and continuously learning both inside and outside of tech.
          </p>
        </div>

        {/* Hobbies Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {hobbiesList.map((hobby, idx) => {
            const Icon = hobbyIconMap[hobby] || Sparkles;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
                className="glass-card glass-card-hover rounded-2xl p-4 flex flex-col items-center justify-center text-center border border-white/10"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-white tracking-tight">{hobby}</span>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
