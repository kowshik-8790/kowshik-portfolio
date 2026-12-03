import React, { useEffect, useState, useCallback, useMemo } from 'react';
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

function parseHashState() {
  const hash = window.location.hash || '';

  if (hash.startsWith('#project/')) {
    const id = hash.replace('#project/', '');
    const daProj = portfolioConfig.projects.find((p) => p.id === id);
    if (daProj) return { track: 'data-analyst', projectId: id };
    const awsProj = portfolioConfig.awsCareer.projects.find((p) => p.id === id);
    if (awsProj) return { track: 'aws-cloud', projectId: id };
  }

  if (hash.startsWith('#/aws-cloud') || hash === '#aws-cloud') {
    return { track: 'aws-cloud', projectId: null };
  }

  return { track: 'data-analyst', projectId: null };
}

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('kowshik-theme');
    return saved ? saved === 'dark' : true;
  });

  const initialState = useMemo(() => parseHashState(), []);
  const [activeTrack, setActiveTrack] = useState(initialState.track);
  const [selectedProjectId, setSelectedProjectId] = useState(initialState.projectId);
  const [activeSection, setActiveSection] = useState('home');
  const [lightboxItem, setLightboxItem] = useState(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  // Build active career page configuration
  const trackData = useMemo(() => {
    if (activeTrack === 'aws-cloud') {
      return portfolioConfig.awsCareer;
    }
    return {
      id: 'data-analyst',
      label: 'Data Analyst',
      statusText: portfolioConfig.personal.statusText,
      hero: {
        eyebrow: 'Data Analytics • Business Intelligence • Predictive Modeling',
        greeting: portfolioConfig.hero.greeting,
        typingRoles: portfolioConfig.hero.typingRoles,
        tagline: portfolioConfig.hero.tagline,
      },
      resume: {
        ...portfolioConfig.resume,
        modalTitle: `${portfolioConfig.personal.name} — Data Analyst Resume`,
      },
      about: {
        paragraphs: portfolioConfig.about.paragraphs,
        snapshot: {
          targetRoles: 'Data Analyst Intern • Junior Data Analyst • BI Analyst (Power BI / SQL)',
        },
      },
      skillCategories: portfolioConfig.skillCategories,
      projects: portfolioConfig.projects,
      certifications: portfolioConfig.certifications,
    };
  }, [activeTrack]);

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

  // Update document title for active career page
  useEffect(() => {
    document.title =
      activeTrack === 'aws-cloud'
        ? 'Kasanaboina Kowshik | AWS Cloud Engineer Portfolio'
        : portfolioConfig.brand.siteTitle;
  }, [activeTrack]);

  // Listen to browser hashchange for track & case study navigation
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashState();
      setActiveTrack(parsed.track);
      setSelectedProjectId(parsed.projectId);
      if (parsed.projectId || window.location.hash.startsWith('#/')) {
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

    const sectionIds = [
      'home',
      'about',
      'skills',
      ...(activeTrack === 'data-analyst' ? ['experience'] : []),
      'projects',
      'certifications',
      'education',
      'contact',
    ];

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

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [selectedProjectId, activeTrack]);

  const handleSelectTrack = useCallback((track) => {
    setActiveTrack(track);
    setSelectedProjectId(null);
    setActiveSection('home');
    window.history.pushState(null, '', track === 'aws-cloud' ? '#/aws-cloud' : '#/data-analyst');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigate = useCallback(
    (sectionId) => {
      if (selectedProjectId) {
        setSelectedProjectId(null);
        window.history.pushState(
          null,
          '',
          activeTrack === 'aws-cloud' ? '#/aws-cloud' : '#/data-analyst'
        );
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
    [selectedProjectId, activeTrack]
  );

  const handleSelectProject = (projectId) => {
    setSelectedProjectId(projectId);
    window.history.pushState(null, '', `#project/${projectId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToProjects = () => {
    setSelectedProjectId(null);
    window.history.pushState(
      null,
      '',
      activeTrack === 'aws-cloud' ? '#/aws-cloud' : '#/data-analyst'
    );
    setTimeout(() => {
      const el = document.getElementById('projects');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const activeProject = selectedProjectId
    ? trackData.projects.find((p) => p.id === selectedProjectId) ||
      portfolioConfig.projects.find((p) => p.id === selectedProjectId) ||
      portfolioConfig.awsCareer.projects.find((p) => p.id === selectedProjectId)
    : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] dark:bg-[#080C16] dark:text-[#F8FAFC] transition-colors duration-300">
        <Navbar
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode((prev) => !prev)}
          activeSection={activeSection}
          activeTrack={activeTrack}
          onSelectTrack={handleSelectTrack}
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
                activeTrack={activeTrack}
                trackData={trackData}
                onExploreWork={() => handleNavigate('projects')}
                onOpenResume={() => setResumeModalOpen(true)}
              />
              <About
                paragraphs={trackData.about.paragraphs}
                targetRoles={trackData.about.snapshot.targetRoles}
              />
              <Skills categories={trackData.skillCategories} />
              {activeTrack === 'data-analyst' && (
                <Experience onViewCertificate={setLightboxItem} />
              )}
              <Projects
                projects={trackData.projects}
                onSelectProject={handleSelectProject}
                onZoomImage={setLightboxItem}
              />
              <Certifications
                certifications={trackData.certifications}
                onViewCertificate={setLightboxItem}
              />
              <Education />
              <Contact />
            </>
          )}
        </main>

        <Footer />
        <BackToTop />

        <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
        <ResumeModal
          isOpen={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
          resumeConfig={trackData.resume}
          modalTitle={trackData.resume.modalTitle}
        />
      </div>
    </MotionConfig>
  );
}
