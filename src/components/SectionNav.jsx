import React, { useEffect, useState } from 'react';
import {
  Home,
  User,
  Layers,
  Code2,
  Box,
  Server,
  Award,
  Star,
  Coffee,
  Mail,
  Briefcase
} from 'lucide-react';

const navItems = [
  { id: 'hero', label: 'Home', Icon: Home },
  { id: 'about', label: 'About', Icon: User },
  { id: 'experience', label: 'Expertise', Icon: Server },
  { id: 'skills', label: 'Skills', Icon: Layers },
  { id: 'projects', label: 'Projects', Icon: Box },
  { id: 'services', label: 'Services', Icon: Briefcase },
  { id: 'achievements', label: 'Growth', Icon: Award },
  { id: 'why-work-with-me', label: 'Why', Icon: Star },
  { id: 'hobbies', label: 'Hobbies', Icon: Coffee },
  { id: 'contact', label: 'Contact', Icon: Mail }
];

export default function SectionNav() {
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActive(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 88; // approximate header height
      const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: 'smooth' });
      setActive(id);
    }
  };

  return (
    <nav className="hidden lg:flex fixed right-6 top-1/2 transform -translate-y-1/2 flex-col gap-3 z-40">
      {navItems.map((item) => {
        const Icon = item.Icon || Code2;
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            onClick={() => handleClick(item.id)}
            aria-label={`Go to ${item.label}`}
            className={`group relative w-12 h-12 rounded-xl flex items-center justify-center transition-all border border-white/10 bg-slate-900/80 hover:bg-white/5 ${isActive ? 'ring-2 ring-blue-500/50 scale-105' : ''}`}
            title={item.label}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'text-blue-400' : 'text-slate-300 group-hover:text-white'}`} />
            <span className="absolute right-14 top-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-1.5 rounded-md text-xs font-medium bg-black/70 text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
