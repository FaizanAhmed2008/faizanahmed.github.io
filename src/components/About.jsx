import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  ShieldCheck, 
  Target, 
  Clock, 
  Code, 
  MessageSquare, 
  Key, 
  CheckCircle2, 
  Cpu, 
  Layers 
} from 'lucide-react';
import { personalInfo, clientTrustGuarantees } from '../data/portfolioData';

export default function About() {
  const principles = [
    {
      title: "Resilient Architecture First",
      description: "Systems designed to handle failures gracefully. Single Points of Failure (SPOFs) are eliminated through redundancy, auto-scaling, and health monitoring.",
      icon: Layers
    },
    {
      title: "Clean Code & Infrastructure as Code",
      description: "No manual server hacks. Every server config, container spec, and cloud resource is version-controlled and reproducible via Terraform & Docker.",
      icon: Code
    },
    {
      title: "Security Baked In, Not Tacked On",
      description: "Zero Trust defaults. Firewall rules, encrypted site-to-site VPNs, principle of least privilege, and automated vulnerability scanning from Day 1.",
      icon: ShieldCheck
    },
    {
      title: "Transparent Client Communication",
      description: "Regular milestone updates, direct Slack/Teams access, clear documentation, and zero technical ambiguity.",
      icon: MessageSquare
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            About & Working Style
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Building Infrastructure & Software Clients Can Rely On.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-400 max-w-3xl">
            I don't just write scripts or deploy containers — I partner with engineering leaders to create reliable, scalable, and secure technical foundations.
          </p>
        </div>

        {/* Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          
          {/* Left Summary Box */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-card rounded-3xl p-8 flex flex-col justify-between"
          >
            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <User className="w-5 h-5 text-blue-400" />
                Who I Am & What I Do
              </h3>
              <p>
                With over <strong className="text-white">5 years of hands-on experience</strong> in Linux systems administration, cloud engineering, and full-stack development, I specialize in taking products from initial architecture to rock-solid production readiness.
              </p>
              <p>
                My background combines deep low-level system understanding (Linux kernel tuning, networking proxies, shell automation) with modern product engineering (React, TypeScript, Node microservices, AWS Terraform).
              </p>
              <p>
                Whether you need to migrate legacy infrastructure to the cloud, secure exposed endpoints, optimize web server throughput, or build a modern web application, I deliver clean, production-grade solutions.
              </p>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-4 pt-8 mt-8 border-t border-white/10 text-center">
              <div>
                <div className="text-2xl font-extrabold text-white font-display">100%</div>
                <div className="text-xs text-slate-400 mt-1">Client Satisfaction</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-white font-display">99.99%</div>
                <div className="text-xs text-slate-400 mt-1">Target SLA Uptime</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-white font-display">&lt; 24h</div>
                <div className="text-xs text-slate-400 mt-1">Avg Response Time</div>
              </div>
            </div>

          </motion.div>

          {/* Right Highlights: Working Style & Client Expectations */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="glass-card rounded-3xl p-6 border-l-4 border-l-blue-500">
              <h4 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                <Target className="w-4 h-4 text-blue-400" />
                My Working Style
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Async-first, proactive, and outcome-oriented. I work autonomously to meet deadlines while keeping you informed with concise progress reports and zero unnecessary friction.
              </p>
            </div>

            <div className="glass-card rounded-3xl p-6 border-l-4 border-l-indigo-500">
              <h4 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-400" />
                What Clients Can Expect
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                High standards of code quality, zero shortcuts, exhaustive testing before production deploys, and clear handoff documentation so your internal team is never locked out.
              </p>
            </div>

            <div className="glass-card rounded-3xl p-6 border-l-4 border-l-emerald-500">
              <h4 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Full Asset Ownership
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                You retain complete 100% ownership of all source code, Terraform configurations, Docker manifests, and credentials.
              </p>
            </div>
          </motion.div>

        </div>

        {/* 4 Guiding Core Principles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {principles.map((p, idx) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <h4 className="text-base font-bold text-white mb-2">{p.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{p.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
