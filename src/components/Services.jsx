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
  Code2, 
  CheckCircle2, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { servicesData } from '../data/portfolioData';

const iconMap = {
  Server: Server,
  Cloud: Cloud,
  Box: Box,
  Globe: Globe,
  ShieldAlert: ShieldAlert,
  Zap: Zap,
  Network: Network,
  Code2: Code2
};

export default function Services({ onSelectService }) {
  return (
    <section id="services" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-white/5">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            Freelance & Consulting Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            What You Can Hire Me For
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-2xl">
            Specialized technical offerings tailored to help your engineering team scale safely, reduce infrastructure spend, and eliminate downtime.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service, idx) => {
            const Icon = iconMap[service.icon] || Server;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Bar: Icon & Category */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                      <Icon className="w-5 h-5 text-blue-400 group-hover:text-white transition-colors" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-white/5">
                      {service.category}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-base font-bold text-white tracking-tight mb-2 group-hover:text-blue-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Key Deliverables List */}
                  <div className="space-y-1.5 pt-3 border-t border-white/5 mb-4">
                    <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Key Deliverables:
                    </div>
                    {service.deliverables.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-1.5 text-[11px] text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-4 border-t border-white/5 mt-2">
                  <button
                    onClick={() => onSelectService(service.title)}
                    className="w-full py-2 rounded-xl bg-slate-900 hover:bg-blue-600 border border-white/10 text-slate-200 hover:text-white text-xs font-semibold transition-all flex items-center justify-center gap-1.5 group/btn"
                  >
                    <span>Inquire for Service</span>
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
