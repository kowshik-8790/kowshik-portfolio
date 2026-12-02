import React from 'react';
import { motion } from 'motion/react';

export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45 }}
      className="max-w-3xl mb-12"
    >
      <div className="inline-flex items-center gap-2 text-xs font-mono-num uppercase tracking-[0.2em] text-sky-600 dark:text-[#38BDF8] font-semibold mb-2">
        <span className="w-5 h-0.5 bg-gradient-to-r from-[#38BDF8] to-[#818CF8] rounded-full" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-[#94A3B8] leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
