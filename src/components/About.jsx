import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, MapPin, Mail } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

export default function About() {
  const { about, personal } = portfolioConfig;

  return (
    <section id="about" className="py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
            About{' '}
            <span className="text-sky-500 dark:text-[#38BDF8]">Me</span>
          </h2>
          <div className="w-16 h-1 rounded-full bg-sky-500 dark:bg-[#38BDF8] mx-auto mt-3" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 space-y-4"
          >
            {about.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-slate-700 dark:text-[#94A3B8] text-base leading-relaxed"
              >
                {para}
              </p>
            ))}
          </motion.div>

          {/* Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-8 space-y-5 border-[#38BDF8]/25"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono-num uppercase tracking-wider text-slate-500 dark:text-[#94A3B8]">
                Candidate Snapshot
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#4ADE80]/15 text-emerald-700 dark:text-[#4ADE80]">
                {personal.expectedGraduation} Grad
              </span>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="p-2 rounded-lg bg-sky-500/10 text-[#38BDF8]">
                  <GraduationCap className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs text-slate-500 dark:text-[#94A3B8]">Education</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-[#F8FAFC]">
                    {personal.degree}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
                    {personal.university} &bull; {personal.expectedGraduation}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="p-2 rounded-lg bg-indigo-500/10 text-[#818CF8]">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs text-slate-500 dark:text-[#94A3B8]">Location</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-[#F8FAFC]">
                    {personal.location}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
                    Open to On-Site, Hybrid &amp; Remote Roles
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="p-2 rounded-lg bg-emerald-500/10 text-[#4ADE80]">
                  <Mail className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 dark:text-[#94A3B8]">Direct Email</p>
                  <a
                    href={`mailto:${personal.email}`}
                    className="text-sm font-bold text-sky-600 dark:text-[#38BDF8] hover:underline break-all"
                  >
                    {personal.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-gradient-to-br from-[#38BDF8]/10 to-[#818CF8]/10 border border-[#38BDF8]/25">
              <p className="text-xs font-mono-num uppercase tracking-wider text-[#38BDF8] font-semibold">
                Target Roles
              </p>
              <p className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC] mt-1">
                Data Analyst Intern &bull; Junior Data Analyst &bull; BI Analyst (Power BI / SQL)
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
