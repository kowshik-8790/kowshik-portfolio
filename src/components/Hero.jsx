import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Download,
  Eye,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

const PARTICLES = [
  { id: 1, x: '8%', y: '22%', size: 4, delay: 0 },
  { id: 2, x: '24%', y: '78%', size: 5, delay: 1.2 },
  { id: 3, x: '45%', y: '18%', size: 3, delay: 0.6 },
  { id: 4, x: '68%', y: '82%', size: 4, delay: 1.8 },
  { id: 5, x: '85%', y: '26%', size: 5, delay: 0.9 },
  { id: 6, x: '92%', y: '66%', size: 3, delay: 2.1 },
  { id: 7, x: '15%', y: '52%', size: 3, delay: 1.5 },
  { id: 8, x: '56%', y: '62%', size: 4, delay: 0.3 },
];

export default function Hero({
  activeTrack,
  trackData,
  onExploreWork,
  onOpenResume,
}) {
  const { personal } = portfolioConfig;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Reset typing animation when switching career pages
  useEffect(() => {
    setRoleIndex(0);
    setDisplayedText('');
    setIsDeleting(false);
  }, [activeTrack]);

  // Typing animation cycling through roles
  useEffect(() => {
    const roles = trackData.hero.typingRoles;
    const currentRole = roles[roleIndex % roles.length];
    const speed = isDeleting ? 38 : 68;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText.length < currentRole.length) {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      } else if (!isDeleting && displayedText.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayedText.length > 0) {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      } else if (isDeleting && displayedText.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex, trackData.hero.typingRoles]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-analytics-grid"
    >
      {/* Ambient Neon Glow Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#38BDF8]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -right-24 w-96 h-96 rounded-full bg-[#818CF8]/15 blur-3xl"
      />

      {/* Animated Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
            className="absolute rounded-full bg-[#38BDF8]/50 dark:bg-[#38BDF8]/70 shadow-[0_0_12px_#38BDF8]"
            animate={{
              y: [0, -18, 0],
              opacity: [0.25, 0.85, 0.25],
            }}
            transition={{
              duration: 5 + p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: p.delay,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          key={activeTrack}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center space-y-6"
        >
          {/* Open to Work Indicator */}
          {personal.openToWork && (
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-[#4ADE80] text-xs font-semibold">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ADE80] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#4ADE80]" />
              </span>
              <span>Open to Work — {trackData.statusText}</span>
            </div>
          )}

          <div className="space-y-3">
            <p className="text-sm font-mono-num uppercase tracking-widest text-sky-600 dark:text-[#38BDF8] font-semibold">
              {trackData.hero.eyebrow}
            </p>
            <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC] leading-[1.12]">
              {trackData.hero.greeting}
            </h1>

            {/* Animated Typing Role */}
            <div className="min-h-[2.4rem] flex items-center justify-center text-xl sm:text-2xl lg:text-3xl font-bold">
              <span className="bg-gradient-to-r from-[#38BDF8] via-[#818CF8] to-[#4ADE80] bg-clip-text text-transparent">
                {displayedText}
              </span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block w-0.5 h-7 bg-[#38BDF8] animate-pulse"
              />
            </div>
          </div>

          <p className="text-base sm:text-lg text-slate-600 dark:text-[#94A3B8] max-w-2xl leading-relaxed">
            {trackData.hero.tagline}
          </p>

          {/* Primary CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
            <button
              type="button"
              onClick={onExploreWork}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#818CF8] text-[#080C16] font-bold text-sm shadow-glow hover:opacity-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={trackData.resume.filePath}
              download={trackData.resume.fileName}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-card glass-card-hover text-slate-900 dark:text-[#F8FAFC] font-semibold text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <Download className="w-4 h-4 text-[#38BDF8]" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC] hover:border-[#38BDF8]/50 font-medium text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <Eye className="w-4 h-4" />
              <span>View Resume</span>
            </button>
          </div>

          {/* Socials & Location */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <div className="flex items-center gap-2.5">
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl glass-card glass-card-hover text-slate-700 dark:text-[#94A3B8] hover:text-[#38BDF8] dark:hover:text-[#38BDF8]"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl glass-card glass-card-hover text-slate-700 dark:text-[#94A3B8] hover:text-[#38BDF8] dark:hover:text-[#38BDF8]"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personal.email}`}
                aria-label="Send Email"
                className="p-2.5 rounded-xl glass-card glass-card-hover text-slate-700 dark:text-[#94A3B8] hover:text-[#38BDF8] dark:hover:text-[#38BDF8]"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <span className="hidden sm:inline-block h-5 w-px bg-slate-300 dark:bg-slate-800" />

            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8]">
              <MapPin className="w-4 h-4 text-[#818CF8]" />
              {personal.location} &bull; {personal.university} (May 2027)
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
