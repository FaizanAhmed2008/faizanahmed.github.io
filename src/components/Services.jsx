import React from 'react';
import { motion } from 'framer-motion';
import { 
  Server, 
  Cloud, 
  Box, 
  Globe, 
  ShieldAlert, 
  Zap, 
  Network, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  Lock,
  Layers,
  Activity,
  Terminal
} from 'lucide-react';
import { servicesOffered } from '../data/portfolioData';

export default function Services({ onSelectService }) {
  return (
    <section id="services" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-white/5">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            Freelance & Engineering Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Services Offered
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-2xl">
            Specialized Linux, DevOps, Cloud Infrastructure, and Security services for businesses seeking reliable, automated, and scalable deployments.
          </p>
        </div>

        {/* Services Grid (22 items) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {servicesOffered.map((serviceTitle, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.02 }}
              className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col justify-between border border-white/10 group"
            >
              <div className="space-y-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">
                  {serviceTitle}
                </h3>
              </div>

              <div className="pt-3 mt-3 border-t border-white/5">
                <button
                  onClick={() => onSelectService(serviceTitle)}
                  className="w-full py-1.5 rounded-lg bg-slate-900 hover:bg-blue-600 text-slate-300 hover:text-white text-[11px] font-semibold transition-all flex items-center justify-center gap-1 group/btn"
                >
                  <span>Inquire</span>
                  <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
