import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, ShieldCheck, Heart } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer({ onOpenHireModal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#09090B] border-t border-white/10 text-slate-400 py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/5">
          
          {/* Brand Info (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">
                FA
              </div>
              <span className="font-bold text-lg text-white tracking-tight">
                {personalInfo.name}
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Senior Full-Stack & DevOps Consultant. Partnering with high-growth engineering teams to build resilient cloud infrastructure and high-throughput software.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Available for Q3/Q4 Consulting Engagements</span>
            </div>
          </div>

          {/* Quick Navigation Links (4 cols) */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4 text-xs">
            <div>
              <div className="font-bold text-white uppercase tracking-wider mb-3">Navigation</div>
              <ul className="space-y-2">
                <li><a href="#about" className="hover:text-white transition-colors">About Me</a></li>
                <li><a href="#skills" className="hover:text-white transition-colors">Skills Matrix</a></li>
                <li><a href="#experience" className="hover:text-white transition-colors">Career Timeline</a></li>
                <li><a href="#projects" className="hover:text-white transition-colors">Case Studies</a></li>
              </ul>
            </div>

            <div>
              <div className="font-bold text-white uppercase tracking-wider mb-3">Services</div>
              <ul className="space-y-2">
                <li><a href="#services" className="hover:text-white transition-colors">Linux Hardening</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">AWS Infrastructure</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Docker Setup</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Security Audits</a></li>
              </ul>
            </div>
          </div>

          {/* Connect / Actions (3 cols) */}
          <div className="md:col-span-3 space-y-4 text-xs">
            <div className="font-bold text-white uppercase tracking-wider">Connect</div>
            <div className="flex items-center gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={onOpenHireModal}
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-md shadow-blue-500/20 transition-all text-xs"
            >
              Scope a Project
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved. Built with React & Tailwind.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
