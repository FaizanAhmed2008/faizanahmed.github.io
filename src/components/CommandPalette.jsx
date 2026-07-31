import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Command, 
  ArrowRight, 
  X, 
  Sparkles, 
  FileText, 
  Mail, 
  FolderGit2, 
  Server, 
  ShieldCheck, 
  User 
} from 'lucide-react';
import { projectsData, servicesData, skillCategories } from '../data/portfolioData';

export default function CommandPalette({ isOpen, onClose, onOpenHireModal, onOpenResumeModal }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open trigger handled in parent
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const quickActions = [
    { title: 'Hire Faizan (Scope Project)', icon: Sparkles, action: () => { onClose(); onOpenHireModal(); } },
    { title: 'View / Download Executive Resume', icon: FileText, action: () => { onClose(); onOpenResumeModal(); } },
    { title: 'Jump to Featured Projects', icon: FolderGit2, action: () => { onClose(); window.location.hash = '#projects'; } },
    { title: 'Jump to Freelance Services', icon: Server, action: () => { onClose(); window.location.hash = '#services'; } },
    { title: 'Direct Email Inquiry', icon: Mail, action: () => { onClose(); window.location.href = 'mailto:faizanahmed.dev@gmail.com'; } },
  ];

  // Search items across skills & projects & services
  const searchResults = query.trim() === '' ? [] : [
    ...projectsData.filter(p => p.title.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase())).map(p => ({
      title: `Project: ${p.title}`,
      subtitle: p.shortDescription,
      action: () => { onClose(); window.location.hash = '#projects'; }
    })),
    ...servicesData.filter(s => s.title.toLowerCase().includes(query.toLowerCase()) || s.description.toLowerCase().includes(query.toLowerCase())).map(s => ({
      title: `Service: ${s.title}`,
      subtitle: s.description,
      action: () => { onClose(); window.location.hash = '#services'; }
    })),
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Palette Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          className="relative w-full max-w-xl bg-[#111827] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-10"
        >
          {/* Input Bar */}
          <div className="flex items-center px-4 py-3 border-b border-white/10 bg-[#09090B]">
            <Search className="w-4 h-4 text-blue-400 mr-3 shrink-0" />
            <input
              type="text"
              autoFocus
              placeholder="Search projects, skills, services, or press ESC..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-white text-sm placeholder-slate-500 focus:outline-none"
            />
            <button onClick={onClose} className="p-1 rounded bg-slate-900 text-slate-400 hover:text-white text-xs">
              ESC
            </button>
          </div>

          {/* Results List */}
          <div className="p-3 max-h-80 overflow-y-auto space-y-1">
            {query.trim() === '' ? (
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 px-3 py-1.5">
                  Quick Actions
                </div>
                {quickActions.map((act, idx) => {
                  const Icon = act.icon;
                  return (
                    <div
                      key={idx}
                      onClick={act.action}
                      className="px-3 py-2.5 rounded-xl hover:bg-blue-600/20 hover:border-blue-500/30 border border-transparent text-slate-200 text-xs font-semibold cursor-pointer transition-colors flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-blue-400" />
                        <span>{act.title}</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
                    </div>
                  );
                })}
              </div>
            ) : searchResults.length > 0 ? (
              searchResults.map((res, idx) => (
                <div
                  key={idx}
                  onClick={res.action}
                  className="px-3 py-2.5 rounded-xl hover:bg-blue-600/20 hover:border-blue-500/30 border border-transparent cursor-pointer transition-colors"
                >
                  <div className="text-xs font-semibold text-white">{res.title}</div>
                  <div className="text-[11px] text-slate-400 line-clamp-1">{res.subtitle}</div>
                </div>
              ))
            ) : (
              <div className="p-6 text-center text-xs text-slate-400">
                No matching results found for "{query}".
              </div>
            )}
          </div>

          {/* Footer hint */}
          <div className="px-4 py-2 bg-[#09090B] border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
            <span>Type to filter portfolio</span>
            <span className="font-mono">⌘K</span>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
