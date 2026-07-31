import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Github, 
  Linkedin, 
  MapPin, 
  Copy, 
  Check, 
  Send, 
  Sparkles, 
  Clock, 
  ShieldCheck 
} from 'lucide-react';
import { personalInfo, clientTrustGuarantees } from '../data/portfolioData';

export default function Contact({ onOpenHireModal }) {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Cloud Infrastructure',
    budget: '$3,000 - $5,000',
    message: ''
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#09090B] border-t border-white/5">
      
      {/* Background Glow */}
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[400px] bg-gradient-to-tr from-blue-600/10 via-indigo-600/10 to-transparent blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info & Trust Card (5 Cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 inline-block">
                Start a Conversation
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mt-2">
                Let's Work Together.
              </h2>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                Have an upcoming project, infrastructure migration, or security audit? Send me a message or scope your project directly.
              </p>
            </div>

            {/* Direct Contact Links */}
            <div className="space-y-4">
              {/* Copy Email Button Card */}
              <div className="glass-card rounded-2xl p-4 flex items-center justify-between border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Direct Email</div>
                    <div className="text-sm font-semibold text-white">{personalInfo.email}</div>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1.5 text-xs font-medium"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Social Channels */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card glass-card-hover rounded-2xl p-4 flex items-center gap-3"
                >
                  <Github className="w-5 h-5 text-slate-300" />
                  <div>
                    <div className="text-xs text-slate-400">GitHub</div>
                    <div className="text-sm font-semibold text-white">@faizanahmed</div>
                  </div>
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card glass-card-hover rounded-2xl p-4 flex items-center gap-3"
                >
                  <Linkedin className="w-5 h-5 text-blue-400" />
                  <div>
                    <div className="text-xs text-slate-400">LinkedIn</div>
                    <div className="text-sm font-semibold text-white">In/FaizanAhmed</div>
                  </div>
                </a>
              </div>

              {/* Location & Availability Badge */}
              <div className="glass-card rounded-2xl p-4 flex items-center gap-3 border border-white/10">
                <MapPin className="w-5 h-5 text-indigo-400 shrink-0" />
                <div className="text-xs text-slate-300">
                  <strong className="text-white">Location:</strong> {personalInfo.location}
                  <span className="block text-[11px] text-slate-400 mt-0.5">Timezone: UTC+5 / Flexible Working Hours</span>
                </div>
              </div>
            </div>

            {/* Guided Scoping Trigger CTA */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-blue-950/60 to-indigo-950/60 border border-blue-500/20 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span>Want a structured estimate?</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Use my 3-step interactive proposal generator to select your required services, timeline, and budget estimate.
              </p>
              <button
                onClick={onOpenHireModal}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-500/25 transition-all"
              >
                Launch Interactive Scope Builder
              </button>
            </div>

          </div>

          {/* Right Column: Contact Form (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-8 sm:p-10 border border-white/10 relative">
              
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Message Received!</h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">
                    Thank you for reaching out. I review all inquiries within 12-24 hours and will follow up with you directly via email.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs font-semibold text-slate-300 hover:text-white"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                        Your Name / Organization *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sarah Jenkins (CTO at Acme Corp)"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                        Work Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="sarah@acmecorp.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Service Required */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                        Primary Service Needed
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                      >
                        <option value="Linux Administration">Linux Administration & Hardening</option>
                        <option value="Cloud Infrastructure">AWS / GCP Cloud Infrastructure</option>
                        <option value="Docker Setup">Docker & Container Deployment</option>
                        <option value="Web Server Configuration">Nginx / Caddy Web Server Config</option>
                        <option value="Security Assessment">Security & API Vulnerability Audit</option>
                        <option value="CI/CD Automation">CI/CD Pipeline Automation</option>
                        <option value="Full-Stack Web Dev">Full-Stack React Application</option>
                      </select>
                    </div>

                    {/* Budget Range */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                        Estimated Budget
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                      >
                        <option value="$1,000 - $3,000">$1,000 — $3,000</option>
                        <option value="$3,000 - $5,000">$3,000 — $5,000</option>
                        <option value="$5,000 - $10,000">$5,000 — $10,000</option>
                        <option value="$10,000+">$10,000+ Enterprise</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Project Details & Objectives *
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Briefly describe your current setup, timeline, and what success looks like for this engagement..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    />
                  </div>

                  {/* Submit CTA */}
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-sm shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Project Inquiry</span>
                  </button>

                  <div className="text-center">
                    <span className="text-[11px] text-slate-400 flex items-center justify-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                      100% confidential. No spam ever. NDA available upon request.
                    </span>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
