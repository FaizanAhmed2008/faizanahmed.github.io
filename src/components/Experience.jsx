import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            Career Timeline & Contracts
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Proven Professional Experience
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-2xl">
            A track record of delivering enterprise-grade cloud systems, automating infrastructure, and engineering high-throughput applications.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative border-l border-white/10 ml-4 sm:ml-6 space-y-12">
          {experienceData.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative pl-8 sm:pl-10"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-3.5 top-1.5 w-7 h-7 rounded-full bg-[#09090B] border-2 border-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <div className="w-2 h-2 rounded-full bg-blue-400"></div>
              </div>

              {/* Experience Card */}
              <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8">
                
                {/* Top Info */}
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 mb-4 border-b border-white/10">
                  <div>
                    <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
                      {exp.type}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-0.5">
                      {exp.role}
                    </h3>
                    <div className="text-sm font-medium text-slate-300 mt-1 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-slate-400" />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-white/10 text-xs font-mono text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-blue-400" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                  {exp.description}
                </p>

                {/* Highlights List */}
                <div className="space-y-2.5 mb-6">
                  {exp.highlights.map((item, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {exp.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 rounded-lg bg-slate-900/80 border border-white/5 text-[11px] font-mono text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
