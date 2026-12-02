import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { Filter, BarChart3, LineChart as LineIcon, PieChart as PieIcon } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

const DONUT_COLORS = ['#4ADE80', '#EF4444', '#38BDF8', '#818CF8'];

export default function AnalyticsExplorer() {
  const [selectedView, setSelectedView] = useState('sales');
  const [regionFilter, setRegionFilter] = useState('All');
  const [gradeTierFilter, setGradeTierFilter] = useState('All');

  const salesProject = portfolioConfig.projects[0].caseStudy;
  const loanProject = portfolioConfig.projects[1].caseStudy;
  const studentProject = portfolioConfig.projects[2].caseStudy;

  const filteredRegions = useMemo(() => {
    if (regionFilter === 'All') return salesProject.regionalChart;
    return salesProject.regionalChart.filter((r) => r.region === regionFilter);
  }, [regionFilter, salesProject.regionalChart]);

  const filteredGrades = useMemo(() => {
    if (gradeTierFilter === 'Prime (A–C)') {
      return loanProject.gradeChart.filter((g) => ['Grade A', 'Grade B', 'Grade C'].includes(g.grade));
    }
    if (gradeTierFilter === 'Subprime (D–F)') {
      return loanProject.gradeChart.filter((g) => ['Grade D', 'Grade E', 'Grade F'].includes(g.grade));
    }
    return loanProject.gradeChart;
  }, [gradeTierFilter, loanProject.gradeChart]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      className="mt-14 glass-card rounded-2xl p-6 sm:p-8 border-[#38BDF8]/25"
    >
      {/* Header & Dataset Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono-num uppercase tracking-wider text-[#38BDF8] font-semibold">
            <BarChart3 className="w-4 h-4" />
            <span>Interactive Analytics Explorer</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F8FAFC] mt-1">
            Live Recharts Visualization Workbench
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8] mt-1">
            Inspect aggregated metrics derived directly from the three portfolio project datasets. Hover any visual for exact figures.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'sales', label: 'Sales BI ($28.8M)', icon: BarChart3 },
            { id: 'loans', label: 'Credit Risk ($190.8M)', icon: PieIcon },
            { id: 'student', label: 'Student ML Features', icon: LineIcon },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = selectedView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedView(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#38BDF8] to-[#818CF8] text-[#080C16] shadow-glow'
                    : 'bg-slate-100 dark:bg-[#080C16] text-slate-700 dark:text-[#94A3B8] border border-slate-200 dark:border-slate-800 hover:border-[#38BDF8]/40'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* View 1: Sales BI */}
      {selectedView === 'sales' && (
        <div className="pt-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono-num text-slate-600 dark:text-[#94A3B8]">
              <Filter className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Filter Region:</span>
              {['All', 'West', 'Central', 'South', 'East'].map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setRegionFilter(reg)}
                  className={`px-2.5 py-1 rounded-lg border text-xs transition-colors ${
                    regionFilter === reg
                      ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-sky-700 dark:text-[#38BDF8] font-semibold'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-400'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
            <span className="text-[11px] font-mono-num px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-[#4ADE80]">
              Source: {salesProject.chartDataNote}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Bar Chart: Regional Revenue vs Profit */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#080C16]/70 border border-slate-200 dark:border-slate-800">
              <h4 className="text-sm font-bold text-slate-900 dark:text-[#F8FAFC] mb-1">
                Regional Revenue &amp; Profit ($ Millions)
              </h4>
              <p className="text-xs text-slate-500 dark:text-[#94A3B8] mb-4">
                Comparing regional top-line sales against operating profit
              </p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={filteredRegions}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
                    <XAxis dataKey="region" tick={{ fill: '#94A3B8', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#94A3B8', fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#080C16',
                        borderColor: 'rgba(56, 189, 248, 0.35)',
                        borderRadius: '10px',
                        color: '#F8FAFC',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Bar dataKey="revenueM" name="Revenue ($M)" fill="#38BDF8" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="profitM" name="Operating Profit ($M)" fill="#4ADE80" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Line Chart: Quarterly Revenue & Margin Trajectory */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#080C16]/70 border border-slate-200 dark:border-slate-800">
              <h4 className="text-sm font-bold text-slate-900 dark:text-[#F8FAFC] mb-1">
                Quarterly Margin % Progression (2023–2025)
              </h4>
              <p className="text-xs text-slate-500 dark:text-[#94A3B8] mb-4">
                Tracking Q1/Q4 seasonal peaks alongside margin compression
              </p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={salesProject.trendChart}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
                    <XAxis dataKey="period" tick={{ fill: '#94A3B8', fontSize: 12 }} />
                    <YAxis domain={[15, 21]} tick={{ fill: '#94A3B8', fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#080C16',
                        borderColor: 'rgba(129, 140, 248, 0.35)',
                        borderRadius: '10px',
                        color: '#F8FAFC',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Line
                      type="monotone"
                      dataKey="margin"
                      name="Profit Margin (%)"
                      stroke="#818CF8"
                      strokeWidth={3}
                      dot={{ r: 4, fill: '#38BDF8' }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View 2: Bank Loan Credit Risk */}
      {selectedView === 'loans' && (
        <div className="pt-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono-num text-slate-600 dark:text-[#94A3B8]">
              <Filter className="w-3.5 h-3.5 text-[#818CF8]" />
              <span>Filter Credit Tier:</span>
              {['All', 'Prime (A–C)', 'Subprime (D–F)'].map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setGradeTierFilter(tier)}
                  className={`px-2.5 py-1 rounded-lg border text-xs transition-colors ${
                    gradeTierFilter === tier
                      ? 'border-[#818CF8] bg-[#818CF8]/15 text-indigo-700 dark:text-[#818CF8] font-semibold'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-400'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
            <span className="text-[11px] font-mono-num px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-[#4ADE80]">
              Source: {loanProject.chartDataNote}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 p-4 rounded-xl bg-slate-50 dark:bg-[#080C16]/70 border border-slate-200 dark:border-slate-800">
              <h4 className="text-sm font-bold text-slate-900 dark:text-[#F8FAFC] mb-1">
                Default Rate % by Credit Grade (A–F)
              </h4>
              <p className="text-xs text-slate-500 dark:text-[#94A3B8] mb-4">
                Subprime Grades E (34.66%) and F (42.34%) concentrate portfolio credit loss
              </p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={filteredGrades}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
                    <XAxis dataKey="grade" tick={{ fill: '#94A3B8', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#94A3B8', fontSize: 12 }} unit="%" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#080C16',
                        borderColor: 'rgba(129, 140, 248, 0.35)',
                        borderRadius: '10px',
                        color: '#F8FAFC',
                      }}
                    />
                    <Bar dataKey="defaultRate" name="Default Rate (%)" fill="#818CF8" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-5 p-4 rounded-xl bg-slate-50 dark:bg-[#080C16]/70 border border-slate-200 dark:border-slate-800">
              <h4 className="text-sm font-bold text-slate-900 dark:text-[#F8FAFC] mb-1">
                Good vs. Bad Loan Capital ($M)
              </h4>
              <p className="text-xs text-slate-500 dark:text-[#94A3B8] mb-4">
                $164.22M performing vs. $26.60M charged-off capital
              </p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={loanProject.qualitySplit}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={56}
                      outerRadius={86}
                      paddingAngle={4}
                    >
                      {loanProject.qualitySplit.map((entry, idx) => (
                        <Cell key={entry.name} fill={DONUT_COLORS[idx % DONUT_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(val) => `$${val}M`}
                      contentStyle={{
                        backgroundColor: '#080C16',
                        borderColor: 'rgba(56, 189, 248, 0.35)',
                        borderRadius: '10px',
                        color: '#F8FAFC',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View 3: Student ML */}
      {selectedView === 'student' && (
        <div className="pt-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
              Gradient Boosting feature importances from the 2,500-record student academic performance model.
            </p>
            <span className="text-[11px] font-mono-num px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300">
              {studentProject.chartDataNote}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#080C16]/70 border border-slate-200 dark:border-slate-800">
            <h4 className="text-sm font-bold text-slate-900 dark:text-[#F8FAFC] mb-1">
              Top Predictive Feature Importances (%)
            </h4>
            <p className="text-xs text-slate-500 dark:text-[#94A3B8] mb-4">
              Relative contribution of academic and behavioral features to final exam prediction
            </p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={studentProject.featureImportanceChart} layout="vertical" margin={{ left: 30 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
                  <XAxis type="number" tick={{ fill: '#94A3B8', fontSize: 12 }} unit="%" />
                  <YAxis type="category" dataKey="feature" width={130} tick={{ fill: '#94A3B8', fontSize: 12 }} />
                  <Tooltip
                    formatter={(val) => `${val}%`}
                    contentStyle={{
                      backgroundColor: '#080C16',
                      borderColor: 'rgba(74, 222, 128, 0.35)',
                      borderRadius: '10px',
                      color: '#F8FAFC',
                    }}
                  />
                  <Bar dataKey="importance" name="Importance (%)" fill="#4ADE80" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
