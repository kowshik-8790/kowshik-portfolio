import React from 'react';
import { motion } from 'motion/react';
import TechIcon from './TechIcon';
import { portfolioConfig } from '../config/portfolioConfig';

const CATEGORY_BORDER = {
  sky: 'hover:border-[#38BDF8]/50',
  indigo: 'hover:border-[#818CF8]/50',
  green: 'hover:border-[#4ADE80]/50',
};

const CATEGORY_DOT = {
  sky: 'bg-[#38BDF8]',
  indigo: 'bg-[#818CF8]',
  green: 'bg-[#4ADE80]',
};

export default function Skills({ categories }) {
  const skillCategories = categories || portfolioConfig.skillCategories;

  return (
    <section id="skills" className="py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
            Technical{' '}
            <span className="text-sky-500 dark:text-[#38BDF8]">Skills</span>
          </h2>
          <div className="w-16 h-1 rounded-full bg-sky-500 dark:bg-[#38BDF8] mx-auto mt-3" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className={`glass-card rounded-2xl p-6 transition-all duration-300 ${
                CATEGORY_BORDER[cat.accent] || CATEGORY_BORDER.sky
              }`}
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    CATEGORY_DOT[cat.accent] || CATEGORY_DOT.sky
                  }`}
                />
                <h3 className="text-lg font-bold text-slate-900 dark:text-[#F8FAFC]">
                  {cat.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8] mb-5">
                {cat.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-[#080C16]/80 text-slate-800 dark:text-[#F8FAFC] border border-slate-200 dark:border-slate-800 hover:border-[#38BDF8]/50 transition-colors"
                  >
                    <TechIcon name={skill.icon} className="w-3.5 h-3.5 shrink-0" />
                    <span>{skill.name}</span>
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
