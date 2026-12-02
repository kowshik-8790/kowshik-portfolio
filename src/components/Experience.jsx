import React from 'react';
import { motion } from 'motion/react';
import { Award, Calendar, CheckCircle2, Eye, MapPin, ShieldAlert } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

export default function Experience({ onViewCertificate }) {
  return (
    <section id="experience" className="py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
            Professional{' '}
            <span className="text-sky-500 dark:text-[#38BDF8]">Experience</span>
          </h2>
          <div className="w-16 h-1 rounded-full bg-sky-500 dark:bg-[#38BDF8] mx-auto mt-3" />
        </motion.div>

        <div className="space-y-6">
          {portfolioConfig.experience.map((exp) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45 }}
              className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border-[#38BDF8]/25"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800/80">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-700 dark:text-[#818CF8] text-xs font-semibold">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>{exp.type}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-[#F8FAFC]">
                    {exp.organization} — {exp.role}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-sky-600 dark:text-[#38BDF8]">
                      <Award className="w-4 h-4" />
                      Platform: {exp.platform}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono-num">
                      <Calendar className="w-4 h-4 text-[#4ADE80]" />
                      Completed: {exp.completedDate}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#818CF8]" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onViewCertificate({
                      title: `${exp.organization} — ${exp.role} (${exp.platform})`,
                      image: exp.certificateImage,
                      pdfUrl: exp.certificatePdf,
                      subtitle: `Completed ${exp.completedDate} • Virtual Job Simulation`,
                    })
                  }
                  className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500/10 border border-[#38BDF8]/35 text-sky-700 dark:text-[#38BDF8] hover:bg-sky-500/20 text-sm font-semibold transition-colors"
                >
                  <Eye className="w-4 h-4" />
                  <span>View Certificate</span>
                </button>
              </div>

              <p className="mt-5 text-sm sm:text-base text-slate-700 dark:text-[#94A3B8] leading-relaxed">
                {exp.summary}
              </p>

              <ul className="mt-4 space-y-2.5">
                {exp.highlights.map((point, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-[#F8FAFC]/90">
                    <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0 mt-1" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {exp.skills.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg text-xs font-mono-num bg-slate-100 dark:bg-[#080C16] text-slate-700 dark:text-[#94A3B8] border border-slate-200 dark:border-slate-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
