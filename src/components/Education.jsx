import React from 'react';
import { motion } from 'motion/react';
import { Calendar, GraduationCap, MapPin, Award } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

export default function Education() {
  return (
    <section id="education" className="py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
            Education{' '}
            <span className="text-sky-500 dark:text-[#38BDF8]">Timeline</span>
          </h2>
          <div className="w-16 h-1 rounded-full bg-sky-500 dark:bg-[#38BDF8] mx-auto mt-3" />
        </motion.div>

        <div className="relative pl-6 sm:pl-10 space-y-8 before:content-[''] before:absolute before:left-2.5 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-[#38BDF8] before:via-[#818CF8] before:to-[#4ADE80]">
          {portfolioConfig.education.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.12 }}
              className="relative"
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[31px] top-6 w-4 h-4 rounded-full bg-[#080C16] border-2 border-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.6)]"
              />

              <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-2 text-xs font-mono-num text-sky-600 dark:text-[#38BDF8] font-semibold">
                      <GraduationCap className="w-4 h-4" />
                      <span>{edu.institution}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                      {edu.degree}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono-num font-semibold bg-emerald-500/15 text-emerald-700 dark:text-[#4ADE80] border border-[#4ADE80]/30">
                      <Award className="w-3.5 h-3.5" />
                      {edu.scoreLabel}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 mt-3 text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8]">
                  <span className="inline-flex items-center gap-1.5 font-mono-num">
                    <Calendar className="w-4 h-4 text-[#818CF8]" />
                    {edu.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#38BDF8]" />
                    {edu.location}
                  </span>
                </div>

                <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                  {edu.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
