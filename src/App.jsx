import React, { useEffect, useState, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import ProjectCaseStudy from './components/ProjectCaseStudy';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Contact from './components/Contact';
import { LightboxModal, ResumeModal, BackToTop, Footer } from './components/Modals';
import { portfolioConfig } from './config/portfolioConfig';

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'experience',
  'projects',
  'certifications',
  'education',
  'contact',
];

function getProjectFromHash() {
  const hash = window.location.hash;
  if (hash.startsWith('#project/')) {
    const id = hash.replace('#project/', '');
    return portfolioConfig.projects.find((p) => p.id === id) || null;
  }
  return null;
}

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('kowshik-theme');
    return saved ? saved === 'dark' : true;
  });
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProjectId, setSelectedProjectId] = useState(() => {
    const proj = getProjectFromHash();
    return proj ? proj.id : null;
  });
  const [lightboxItem, setLightboxItem] = useState(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  // Apply theme class to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('kowshik-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('kowshik-theme', 'light');
    }
  }, [darkMode]);

  // Listen to browser hashchange for case study navigation
  useEffect(() => {
    const onHashChange = () => {
      const proj = getProjectFromHash();
      setSelectedProjectId(proj ? proj.id : null);
      if (proj) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Scroll spy for active navbar item
  useEffect(() => {
    if (selectedProjectId) {
      setActiveSection('projects');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [selectedProjectId]);

  const handleNavigate = useCallback(
    (sectionId) => {
      if (selectedProjectId) {
        setSelectedProjectId(null);
        window.history.pushState(null, '', `#${sectionId}`);
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
      setActiveSection(sectionId);
    },
    [selectedProjectId]
  );

  const handleSelectProject = (projectId) => {
    setSelectedProjectId(projectId);
    window.history.pushState(null, '', `#project/${projectId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToProjects = () => {
    setSelectedProjectId(null);
    window.history.pushState(null, '', '#projects');
    setTimeout(() => {
      const el = document.getElementById('projects');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const activeProject = selectedProjectId
    ? portfolioConfig.projects.find((p) => p.id === selectedProjectId)
    : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] dark:bg-[#080C16] dark:text-[#F8FAFC] transition-colors duration-300">
        <Navbar
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode((prev) => !prev)}
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onOpenResume={() => setResumeModalOpen(true)}
        />

        <main id="main-content">
          {activeProject ? (
            <ProjectCaseStudy
              project={activeProject}
              onBack={handleBackToProjects}
              onZoomImage={setLightboxItem}
            />
          ) : (
            <>
              <Hero
                onExploreWork={() => handleNavigate('projects')}
                onOpenResume={() => setResumeModalOpen(true)}
              />
              <About />
              <Skills />
              <Experience onViewCertificate={setLightboxItem} />
              <Projects
                onSelectProject={handleSelectProject}
                onZoomImage={setLightboxItem}
              />
              <Certifications onViewCertificate={setLightboxItem} />
              <Education />
              <Contact />
            </>
          )}
        </main>

        <Footer onNavigate={handleNavigate} />
        <BackToTop />

        <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
        <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
      </div>
    </MotionConfig>
  );
}
