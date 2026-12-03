import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon, FileText, BarChart3, Cloud } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

export default function Navbar({
  darkMode,
  onToggleTheme,
  activeSection,
  activeTrack,
  onSelectTrack,
  onNavigate,
  onOpenResume,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    ...(activeTrack === 'data-analyst' ? [{ id: 'experience', label: 'Experience' }] : []),
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ];

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  const handleTrackSwitch = (track) => {
    setMobileOpen(false);
    onSelectTrack(track);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 dark:bg-[#080C16]/85 backdrop-blur-xl border-b border-slate-200/70 dark:border-slate-800/80 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#38BDF8] focus:text-[#080C16] focus:font-semibold"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3"
      >
        {/* Logo + Career Page Switcher */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC] flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-md px-1"
          >
            <span>{portfolioConfig.brand.logoText.replace('.', '')}</span>
            <span className="text-[#38BDF8]">.</span>
          </button>

          {/* Two Dedicated Career Pages Switcher */}
          <div
            role="group"
            aria-label="Select career track"
            className="hidden sm:inline-flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-[#111B2C] border border-slate-200 dark:border-slate-800"
          >
            <button
              type="button"
              onClick={() => handleTrackSwitch('data-analyst')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                activeTrack === 'data-analyst'
                  ? 'bg-[#38BDF8] text-[#080C16] shadow-sm'
                  : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC]'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Data Analyst</span>
            </button>
            <button
              type="button"
              onClick={() => handleTrackSwitch('aws-cloud')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                activeTrack === 'aws-cloud'
                  ? 'bg-[#38BDF8] text-[#080C16] shadow-sm'
                  : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC]'
              }`}
            >
              <Cloud className="w-3.5 h-3.5" />
              <span>AWS Cloud</span>
            </button>
          </div>
        </div>

        {/* Desktop Links */}
        <ul className="hidden xl:flex items-center gap-0.5">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-2.5 py-2 text-sm font-medium rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                    isActive
                      ? 'text-sky-600 dark:text-[#38BDF8]'
                      : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#818CF8]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-sky-500/30 dark:border-[#38BDF8]/30 bg-sky-500/10 text-sky-700 dark:text-[#38BDF8] hover:bg-sky-500/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-[#111B2C]/80 text-slate-700 dark:text-[#F8FAFC] hover:border-[#38BDF8]/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="xl:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-[#111B2C]/80 text-slate-700 dark:text-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-[#38BDF8] via-[#818CF8] to-[#4ADE80]"
      />

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="xl:hidden overflow-hidden bg-white/95 dark:bg-[#080C16]/95 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800"
          >
            <div className="px-4 py-4 space-y-2">
              {/* Mobile Track Switcher */}
              <div className="grid grid-cols-2 gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => handleTrackSwitch('data-analyst')}
                  className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold ${
                    activeTrack === 'data-analyst'
                      ? 'bg-[#38BDF8] text-[#080C16]'
                      : 'bg-slate-100 dark:bg-[#111B2C] text-slate-700 dark:text-[#94A3B8]'
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>Data Analyst</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleTrackSwitch('aws-cloud')}
                  className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold ${
                    activeTrack === 'aws-cloud'
                      ? 'bg-[#38BDF8] text-[#080C16]'
                      : 'bg-slate-100 dark:bg-[#111B2C] text-slate-700 dark:text-[#94A3B8]'
                  }`}
                >
                  <Cloud className="w-3.5 h-3.5" />
                  <span>AWS Cloud</span>
                </button>
              </div>

              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-sky-500/10 text-sky-600 dark:text-[#38BDF8]'
                        : 'text-slate-700 dark:text-[#94A3B8] hover:bg-slate-100 dark:hover:bg-[#111B2C]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#38BDF8] text-[#080C16] font-semibold text-sm"
                >
                  <FileText className="w-4 h-4" />
                  View &amp; Download Resume
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
