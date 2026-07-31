import React from 'react';
import { motion } from 'framer-motion';
import { 
  Server, 
  Box, 
  Layers, 
  Cloud, 
  ShieldCheck, 
  Lock, 
  Globe, 
  Network, 
  Terminal, 
  RefreshCw, 
  ShieldAlert, 
  Activity,
  CheckCircle2
} from 'lucide-react';
import { coreExpertise } from '../data/portfolioData';

const expertiseIconMap = {
  "Linux Administration": Server,
  "Docker & Containers": Box,
  "Kubernetes": Layers,
  "AWS Cloud": Cloud,
  "Cloud Infrastructure": Cloud,
  "CI/CD Pipelines": RefreshCw,
  "Infrastructure Security": ShieldCheck,
  "Server Hardening": Lock,
  "Reverse Proxy & Nginx": Globe,
  "Networking": Network,
  "Python Automation": Terminal,
  "Deployment Automation": RefreshCw,
  "API Security": ShieldAlert,
  "Monitoring & Logging": Activity
};

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            Specialized Areas
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Core Technical Expertise
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-2xl">
            Practical skills applied across Linux server environments, cloud deployments, and security workflows.
          </p>
        </div>

        {/* Core Expertise Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreExpertise.map((item, idx) => {
            const Icon = expertiseIconMap[item.title] || Server;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between border border-white/10"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4 text-blue-400">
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
