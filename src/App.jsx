import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Services from './components/Services';
import Achievements from './components/Achievements';
import Hobbies from './components/Hobbies';
import WhyWorkWithMe from './components/WhyWorkWithMe';
import Contact from './components/Contact';
import Footer from './components/Footer';
import HireModal from './components/HireModal';
import ResumeModal from './components/ResumeModal';
import CommandPalette from './components/CommandPalette';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isHireModalOpen, setIsHireModalOpen] = useState(false);
  const [initialHireService, setInitialHireService] = useState('');
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isCmdPaletteOpen, setIsCmdPaletteOpen] = useState(false);

  const handleOpenHireModal = (serviceTitle = '') => {
    setInitialHireService(serviceTitle);
    setIsHireModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F9FAFB] font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Navbar */}
      <Navbar 
        onOpenHireModal={() => handleOpenHireModal()} 
        onOpenCmdPalette={() => setIsCmdPaletteOpen(true)}
      />

      {/* Hero Section */}
      <Hero 
        onOpenHireModal={() => handleOpenHireModal()}
        onOpenResumeModal={() => setIsResumeModalOpen(true)}
      />

      {/* About Me */}
      <About />

      {/* Core Expertise (in Experience) */}
      <Experience />

      {/* Skills Matrix & Tech Stack Grid */}
      <Skills />

      {/* Showcase Projects */}
      <Projects 
        onSelectProject={(project) => setSelectedProject(project)}
      />

      {/* Services Offered */}
      <Services 
        onSelectService={(serviceTitle) => handleOpenHireModal(serviceTitle)}
      />

      {/* Technical Growth Achievements */}
      <Achievements />

      {/* Why Work With Me */}
      <WhyWorkWithMe />

      {/* Hobbies & Interests */}
      <Hobbies />

      {/* Contact Section */}
      <Contact 
        onOpenHireModal={() => handleOpenHireModal()}
      />

      {/* Footer */}
      <Footer 
        onOpenHireModal={() => handleOpenHireModal()}
      />

      {/* Modals & Overlays */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />

      <HireModal 
        isOpen={isHireModalOpen} 
        onClose={() => setIsHireModalOpen(false)}
        initialService={initialHireService}
      />

      <ResumeModal 
        isOpen={isResumeModalOpen} 
        onClose={() => setIsResumeModalOpen(false)}
      />

      <CommandPalette 
        isOpen={isCmdPaletteOpen}
        onClose={() => setIsCmdPaletteOpen(false)}
        onOpenHireModal={() => handleOpenHireModal()}
        onOpenResumeModal={() => setIsResumeModalOpen(true)}
      />

    </div>
  );
}
