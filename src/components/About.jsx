import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  ShieldCheck, 
  Target, 
  Clock, 
  Code, 
  BookOpen, 
  Server, 
  CheckCircle2, 
  Cpu, 
  Layers 
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Background & Technical Focus
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-400 max-w-3xl">
            Building reliable cloud infrastructure, automating deployment pipelines, and hardening systems.
          </p>
        </div>

        {/* Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Main Introduction Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8 glass-card rounded-3xl p-8 flex flex-col justify-between"
          >
            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <User className="w-5 h-5 text-blue-400" />
                Who I Am & What I Do
              </h3>
              
              <p>
                I am a <strong className="text-white">Computer Science student</strong> and a passionate <strong className="text-white">Cyber Security enthusiast</strong> deeply interested in <strong className="text-white">Linux, DevOps, and Cloud Engineering</strong>.
              </p>
              
              <p>
                I enjoy building secure infrastructure, configuring web server proxies, and setting up automated deployment pipelines. I continuously learn by building real-world, production-style projects that solve actual technical challenges.
              </p>

              <p className="text-blue-300 font-medium bg-blue-500/10 p-4 rounded-2xl border border-blue-500/20">
                🚀 {personalInfo.freelancePitch}
              </p>
            </div>

            {/* Core Values List */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 mt-8 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Hands-On Project Focus</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Security-First Mindset</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <BookOpen className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Continuous Learning</span>
              </div>
            </div>

          </motion.div>

          {/* Right Cards: Quick Specs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-4 flex flex-col gap-6"
          >
            <div className="glass-card rounded-3xl p-6 border-l-4 border-l-blue-500 space-y-2">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Server className="w-4 h-4 text-blue-400" />
                Linux & Systems Focus
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Proficient in Linux administration (Ubuntu, Debian, CentOS), shell scripting, SSH hardening, UFW firewall configuration, and system service management.
              </p>
            </div>

            <div className="glass-card rounded-3xl p-6 border-l-4 border-l-indigo-500 space-y-2">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-400" />
                DevOps & Containers
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Building multi-stage Docker builds, orchestrating multi-container applications with Docker Compose, and deploying Kubernetes workloads with Ingress & persistent storage.
              </p>
            </div>

            <div className="glass-card rounded-3xl p-6 border-l-4 border-l-emerald-500 space-y-2">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Cloud & Security
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                AWS deployment (EC2, S3, IAM, Route53, CloudWatch), network security audits, Wireshark packet inspection, and server hardening.
              </p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
