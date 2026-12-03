import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  Code2,
  Copy,
  Check,
  Database,
  ExternalLink,
  Github,
  Info,
  Lightbulb,
  Maximize2,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

const PIE_COLORS = ['#4ADE80', '#EF4444'];

export default function ProjectCaseStudy({ project, onBack, onZoomImage }) {
  const [copiedSql, setCopiedSql] = useState(false);

  if (!project) return null;
  const { caseStudy } = project;

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(caseStudy.sqlAndEda.code);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 1800);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-24 pb-20 min-h-screen"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-card glass-card-hover text-sm font-semibold text-slate-800 dark:text-[#F8FAFC]"
          >
            <ArrowLeft className="w-4 h-4 text-[#38BDF8]" />
            <span>Back to Projects</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#818CF8] text-[#080C16] font-bold text-sm"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Source Code</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#4ADE80]/40 bg-[#4ADE80]/10 text-[#4ADE80] font-semibold text-sm"
              >
                <span>Live Dashboard</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="px-3 py-2 rounded-xl text-xs font-mono-num border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-[#94A3B8]">
                {project.liveNote}
              </span>
            )}
          </div>
        </div>

        {/* Hero Case Study Header */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 border-[#38BDF8]/30 space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-xs font-mono-num font-semibold bg-sky-500/15 text-sky-700 dark:text-[#38BDF8] border border-[#38BDF8]/30">
              {project.category}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono-num font-semibold bg-emerald-500/15 text-emerald-700 dark:text-[#4ADE80] border border-[#4ADE80]/30">
              {project.datasetBadge}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-[#F8FAFC]">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-[#94A3B8]">
            {caseStudy.overview}
          </p>

          {/* All Key Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
            {project.keyMetrics.map((m) => (
              <div
                key={m.label}
                className="p-3 rounded-xl bg-slate-50 dark:bg-[#080C16]/80 border border-slate-200 dark:border-slate-800"
              >
                <p className="font-mono-num text-base font-bold text-[#38BDF8]">{m.value}</p>
                <p className="text-[11px] text-slate-600 dark:text-[#94A3B8] mt-0.5">{m.label}</p>
              </div>
            ))}
          </div>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#080C16] text-slate-800 dark:text-[#F8FAFC] border border-slate-200 dark:border-slate-800"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Dashboard Screenshot Preview */}
        <div className="glass-card rounded-2xl overflow-hidden border-slate-200 dark:border-slate-800">
          <div className="px-6 py-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-[#F8FAFC]">
                Dashboard &amp; Visual Output Preview
              </h2>
              <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
                {project.screenshotIsPlaceholder
                  ? 'Placeholder visual mockup — click expand for full-screen view'
                  : 'Project screenshot — click expand for full-screen view'}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onZoomImage({
                  title: project.title,
                  image: project.screenshot,
                  subtitle: project.datasetBadge,
                })
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/10 text-sky-700 dark:text-[#38BDF8] border border-[#38BDF8]/30 hover:bg-sky-500/20"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Full Screen</span>
            </button>
          </div>
          <img
            src={project.screenshot}
            alt={`${project.title} full dashboard preview`}
            className="w-full max-h-[460px] object-contain bg-[#080C16]"
          />
        </div>

        {/* Problem & Architecture / Dataset Description */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#38BDF8] font-bold text-sm uppercase tracking-wider font-mono-num">
              <Target className="w-4 h-4" />
              <span>Problem &amp; Objective</span>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-[#94A3B8] leading-relaxed">
              {caseStudy.businessProblem}
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#818CF8] font-bold text-sm uppercase tracking-wider font-mono-num">
              <Database className="w-4 h-4" />
              <span>{caseStudy.regionalChart || caseStudy.gradeChart || caseStudy.featureImportanceChart ? 'Dataset Description' : 'Infrastructure & Stack Scope'}</span>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-[#94A3B8] leading-relaxed">
              {caseStudy.datasetDescription}
            </p>
          </div>
        </div>

        {/* Implementation Steps */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
            {caseStudy.regionalChart || caseStudy.gradeChart || caseStudy.featureImportanceChart ? 'Data Cleaning & Preprocessing Pipeline' : 'Cloud Provisioning & Security Controls'}
          </h2>
          <ul className="space-y-2.5">
            {caseStudy.dataCleaning.map((step, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-[#94A3B8]">
                <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0 mt-1" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Code / Architecture Snippet */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-[#38BDF8]">
              <Code2 className="w-5 h-5" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                {caseStudy.regionalChart || caseStudy.gradeChart || caseStudy.featureImportanceChart ? 'SQL Queries & Exploratory Data Analysis' : 'Architecture & Deployment Commands'}
              </h2>
            </div>
            <button
              type="button"
              onClick={handleCopySql}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono-num bg-slate-100 dark:bg-[#080C16] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-[#94A3B8] hover:border-[#38BDF8]"
            >
              {copiedSql ? <Check className="w-3.5 h-3.5 text-[#4ADE80]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSql ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <p className="text-sm text-slate-600 dark:text-[#94A3B8]">{caseStudy.sqlAndEda.description}</p>
          <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#050810]">
            <div className="px-4 py-2 text-xs font-mono-num text-[#38BDF8] bg-[#0B1221] border-b border-slate-800">
              {caseStudy.sqlAndEda.snippetTitle}
            </div>
            <pre className="p-4 overflow-x-auto text-xs sm:text-sm font-mono-num text-slate-200 leading-relaxed">
              <code>{caseStudy.sqlAndEda.code}</code>
            </pre>
          </div>
        </div>

        {/* Data Modeling or Model Training */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-5">
          <h2 className="text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
            {caseStudy.modeling.title}
          </h2>

          {caseStudy.modeling.note && (
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 text-xs sm:text-sm text-amber-800 dark:text-amber-200">
              <Info className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{caseStudy.modeling.note}</span>
            </div>
          )}

          {/* Separated Regression vs Classification tables for Project 3 */}
          {caseStudy.modeling.regressionMetrics && caseStudy.modeling.classificationMetrics && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#080C16]/80 border border-[#38BDF8]/25">
                <h3 className="text-sm font-bold text-[#38BDF8] font-mono-num uppercase tracking-wider mb-3">
                  Task 1: Score Regression Metrics
                </h3>
                <div className="space-y-2">
                  {caseStudy.modeling.regressionMetrics.map((m) => (
                    <div key={m.metric} className="flex items-center justify-between text-sm">
                      <span className="text-slate-600 dark:text-[#94A3B8]">{m.metric}</span>
                      <span className="font-mono-num font-bold text-slate-900 dark:text-[#F8FAFC]">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#080C16]/80 border border-[#4ADE80]/25">
                <h3 className="text-sm font-bold text-[#4ADE80] font-mono-num uppercase tracking-wider mb-3">
                  Task 2: Pass / Risk Classification Metrics
                </h3>
                <div className="space-y-2">
                  {caseStudy.modeling.classificationMetrics.map((m) => (
                    <div key={m.metric} className="flex items-center justify-between text-sm">
                      <span className="text-slate-600 dark:text-[#94A3B8]">{m.metric}</span>
                      <span className="font-mono-num font-bold text-slate-900 dark:text-[#F8FAFC]">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <ul className="space-y-2.5">
            {caseStudy.modeling.details.map((d, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-[#94A3B8]">
                <CheckCircle2 className="w-4 h-4 text-[#818CF8] shrink-0 mt-1" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Project-Specific Interactive Recharts Section (when chart data is present) */}
        {(caseStudy.regionalChart || caseStudy.gradeChart || caseStudy.featureImportanceChart) && (
        <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
              Interactive Data Breakdown
            </h2>
            <span className="text-xs font-mono-num text-[#4ADE80]">
              {caseStudy.chartDataNote}
            </span>
          </div>

          {caseStudy.regionalChart && (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={caseStudy.regionalChart}>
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
                  <Legend />
                  <Bar dataKey="revenueM" name="Revenue ($M)" fill="#38BDF8" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="profitM" name="Profit ($M)" fill="#4ADE80" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {caseStudy.gradeChart && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={caseStudy.gradeChart}>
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
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={caseStudy.qualitySplit}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={52}
                      outerRadius={82}
                      paddingAngle={4}
                    >
                      {caseStudy.qualitySplit.map((entry, idx) => (
                        <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v) => `$${v}M`} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {caseStudy.featureImportanceChart && (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={caseStudy.featureImportanceChart} layout="vertical" margin={{ left: 30 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
                  <XAxis type="number" tick={{ fill: '#94A3B8', fontSize: 12 }} unit="%" />
                  <YAxis type="category" dataKey="feature" width={130} tick={{ fill: '#94A3B8', fontSize: 12 }} />
                  <Tooltip formatter={(v) => `${v}%`} />
                  <Bar dataKey="importance" name="Importance (%)" fill="#4ADE80" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
        )}

        {/* Key Insights & Business Recommendations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#4ADE80] font-bold text-sm uppercase tracking-wider font-mono-num">
              <TrendingUp className="w-4 h-4" />
              <span>Key Insights &amp; Findings</span>
            </div>
            <ul className="space-y-3">
              {caseStudy.insights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-[#94A3B8]">
                  <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#38BDF8] font-bold text-sm uppercase tracking-wider font-mono-num">
              <Lightbulb className="w-4 h-4" />
              <span>Business Recommendations</span>
            </div>
            <ul className="space-y-3">
              {caseStudy.recommendations.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-[#94A3B8]">
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Back Button */}
        <div className="pt-4 flex justify-center">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-card glass-card-hover font-semibold text-sm text-slate-900 dark:text-[#F8FAFC]"
          >
            <ArrowLeft className="w-4 h-4 text-[#38BDF8]" />
            <span>Back to All Projects</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
