import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Github, Maximize2 } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

export default function Projects({ onSelectProject, onZoomImage }) {
  const projects = portfolioConfig.projects;

  return (
    <section id="projects" className="py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
            Featured{' '}
            <span className="text-sky-500 dark:text-[#38BDF8]">Projects</span>
          </h2>
          <div className="w-16 h-1 rounded-full bg-sky-500 dark:bg-[#38BDF8] mx-auto mt-3" />
        </motion.div>

        {/* Clean Minimal Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group rounded-2xl overflow-hidden bg-white dark:bg-[#0E1525] border border-slate-200/90 dark:border-slate-800/90 hover:border-sky-400/50 dark:hover:border-[#38BDF8]/45 shadow-lg shadow-slate-900/5 dark:shadow-black/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Clean Top Banner Image */}
                <div className="relative h-56 sm:h-60 bg-[#080C16] overflow-hidden">
                  <img
                    src={project.screenshot}
                    alt={`${project.title} dashboard preview`}
                    loading="lazy"
                    onClick={() =>
                      onZoomImage({
                        title: project.title,
                        image: project.screenshot,
                        subtitle: project.screenshotIsPlaceholder
                          ? 'Dashboard Screenshot Placeholder — Replace with exported Power BI / App screenshot in portfolioConfig.js'
                          : project.datasetBadge,
                      })
                    }
                    className="w-full h-full object-cover object-top cursor-pointer transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white dark:from-[#0E1525] to-transparent" />

                  <button
                    type="button"
                    onClick={() =>
                      onZoomImage({
                        title: project.title,
                        image: project.screenshot,
                        subtitle: project.screenshotIsPlaceholder
                          ? 'Dashboard Screenshot Placeholder — Replace with exported Power BI / App screenshot in portfolioConfig.js'
                          : project.datasetBadge,
                      })
                    }
                    aria-label={`View ${project.title} screenshot full screen`}
                    className="opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200 absolute top-3 right-3 p-2 rounded-lg bg-[#080C16]/80 text-[#F8FAFC] border border-slate-700 hover:border-[#38BDF8] hover:text-[#38BDF8]"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Card Body */}
                <div className="px-6 pt-3 pb-6 space-y-3.5">
                  <div className="flex items-start justify-between gap-4">
                    <h3
                      onClick={() => onSelectProject(project.id)}
                      className="text-xl font-bold text-slate-900 dark:text-[#F8FAFC] hover:text-sky-600 dark:hover:text-[#38BDF8] transition-colors cursor-pointer leading-snug"
                    >
                      {project.title}
                    </h3>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className="shrink-0 p-1.5 rounded-lg text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC] hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                    {project.caseStudy.overview}
                  </p>

                  {/* Compact Key Metrics Inline Strip */}
                  <p className="text-xs font-mono-num text-emerald-700 dark:text-[#4ADE80]/90">
                    {project.keyMetrics
                      .slice(0, 3)
                      .map((m) => `${m.value} ${m.label}`)
                      .join('  •  ')}
                  </p>

                  {/* Clean Blue Tech Pills + Subtle Case Study Link */}
                  <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-xs font-medium bg-sky-500/10 text-sky-700 dark:bg-[#0D253F]/80 dark:text-[#38BDF8] border border-sky-500/20 dark:border-[#38BDF8]/25"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 dark:text-[#38BDF8] hover:underline whitespace-nowrap"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
