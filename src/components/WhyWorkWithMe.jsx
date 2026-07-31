import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  MessageSquare, 
  Layers, 
  Zap, 
  Server, 
  FileText, 
  CheckCircle2 
} from 'lucide-react';
import { whyWorkWithMe } from '../data/portfolioData';

const iconMap = {
  "Security-First Mindset": ShieldCheck,
  "Reliable & Transparent Communication": MessageSquare,
  "Modern DevOps Practices": Layers,
  "Automation Focused": Zap,
  "Scalable Infrastructure": Server,
  "Clean Documentation": FileText,
  "Production-Ready Deployments": CheckCircle2
};

export default function WhyWorkWithMe() {
  return (
    <section id="why-work-with-me" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            Client Value Proposition
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Why Work With Me
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-2xl">
            Every engagement prioritizes trust, security, automated workflows, clear documentation, and zero-downtime production standards.
          </p>
        </div>

        {/* Why Work With Me Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyWorkWithMe.map((item, idx) => {
            const Icon = iconMap[item.title] || ShieldCheck;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between border border-white/10"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white tracking-tight mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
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
