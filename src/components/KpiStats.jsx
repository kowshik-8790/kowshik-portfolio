import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Award, BarChart2, Database, Layers, Info } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

const ICONS = {
  records: Database,
  projects: BarChart2,
  dax: Layers,
  forage: Award,
};

const ACCENT_STYLES = {
  sky: 'text-sky-600 dark:text-[#38BDF8] border-sky-500/25 bg-sky-500/10',
  indigo: 'text-indigo-600 dark:text-[#818CF8] border-indigo-500/25 bg-indigo-500/10',
  green: 'text-emerald-600 dark:text-[#4ADE80] border-emerald-500/25 bg-emerald-500/10',
};

function CountUpNumber({ target, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1200;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * target);
      setCount(start);
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [inView, target]);

  return (
    <span ref={ref} className="font-mono-num">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function KpiStats() {
  return (
    <section aria-label="Portfolio KPI Statistics" className="py-10 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {portfolioConfig.kpis.map((kpi, idx) => {
            const Icon = ICONS[kpi.id] || Database;
            const style = ACCENT_STYLES[kpi.accent] || ACCENT_STYLES.sky;
            return (
              <motion.div
                key={kpi.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className={`p-2.5 rounded-xl border ${style}`}>
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-[10px] font-mono-num uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 dark:bg-[#080C16] text-slate-600 dark:text-[#94A3B8] border border-slate-200 dark:border-slate-800">
                    {kpi.category}
                  </span>
                </div>

                <div className="mt-4">
                  <div className="text-3xl font-extrabold text-slate-900 dark:text-[#F8FAFC]">
                    <CountUpNumber target={kpi.value} suffix={kpi.suffix} />
                  </div>
                  <p className="text-sm font-semibold text-slate-800 dark:text-[#F8FAFC] mt-1">
                    {kpi.label}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-[#94A3B8] mt-0.5">
                    {kpi.sublabel}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-4 flex items-start sm:items-center gap-2 text-xs text-slate-500 dark:text-[#94A3B8] max-w-4xl">
          <Info className="w-4 h-4 shrink-0 text-[#38BDF8] mt-0.5 sm:mt-0" />
          <span>{portfolioConfig.kpiDisclaimer}</span>
        </p>
      </div>
    </section>
  );
}
