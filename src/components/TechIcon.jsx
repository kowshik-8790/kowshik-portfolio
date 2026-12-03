import React from 'react';
import {
  BarChart3,
  Database,
  FileSpreadsheet,
  GitBranch,
  Layers,
  PieChart,
  Repeat,
  Search,
  Server,
  ShieldCheck,
  Sliders,
  Sparkles,
  Table2,
  Target,
  TrendingUp,
  AlertTriangle,
  Cloud,
  Cpu,
  Globe,
  Lock,
  Network,
  Terminal,
  Wrench,
  Zap,
} from 'lucide-react';

/**
 * Renders official-style technology logos (inline SVG) or Lucide icons for analytical skills.
 */
export default function TechIcon({ name, className = 'w-4 h-4' }) {
  switch (name) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M11.9 2C7.4 2 7.8 3.9 7.8 3.9l.01 2.02h4.18v.61H6.16S3.2 6.2 3.2 10.6c0 4.4 2.45 4.25 2.45 4.25h1.46v-2.05s-.08-2.45 2.4-2.45h4.14s2.32.04 2.32-2.25V4.25S16.32 2 11.9 2zm-2.3 1.3a.75.75 0 110 1.5.75.75 0 010-1.5z"
            fill="#38BDF8"
          />
          <path
            d="M12.1 22c4.5 0 4.1-1.9 4.1-1.9l-.01-2.02h-4.18v-.61h5.83s2.96.33 2.96-4.07c0-4.4-2.45-4.25-2.45-4.25h-1.46v2.05s.08 2.45-2.4 2.45h-4.14s-2.32-.04-2.32 2.25v3.85S7.68 22 12.1 22zm2.3-1.3a.75.75 0 110-1.5.75.75 0 010 1.5z"
            fill="#FACC15"
          />
        </svg>
      );
    case 'mysql':
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="8" ry="3" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" stroke="#818CF8" strokeWidth="1.8" />
        </svg>
      );
    case 'sqlite':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="3" width="16" height="18" rx="3" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M8 8h8M8 12h8M8 16h5" stroke="#4ADE80" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'pandas':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="5" y="4" width="3" height="10" rx="1" fill="#818CF8" />
          <rect x="5" y="16" width="3" height="4" rx="1" fill="#38BDF8" />
          <rect x="10.5" y="9" width="3" height="11" rx="1" fill="#F8FAFC" />
          <rect x="16" y="4" width="3" height="4" rx="1" fill="#FACC15" />
          <rect x="16" y="10" width="3" height="10" rx="1" fill="#818CF8" />
        </svg>
      );
    case 'numpy':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2L21 7v10l-9 5-9-5V7l9-5z" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M9 15V9l6 6V9" stroke="#818CF8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'powerbi':
    case 'dax':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="13" width="3.5" height="7" rx="1" fill="#FACC15" />
          <rect x="10" y="9" width="3.5" height="11" rx="1" fill="#F59E0B" />
          <rect x="16" y="4" width="3.5" height="16" rx="1" fill="#FDE047" />
        </svg>
      );
    case 'excel':
      return <FileSpreadsheet className={`${className} text-emerald-400`} aria-hidden="true" />;
    case 'sklearn':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="9.5" cy="14.5" r="5.5" stroke="#FB923C" strokeWidth="1.8" />
          <circle cx="16" cy="9" r="4" stroke="#38BDF8" strokeWidth="1.8" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="12" y="2" width="14" height="14" rx="2.5" transform="rotate(45 12 2)" stroke="#F97316" strokeWidth="1.8" />
          <circle cx="12" cy="9" r="1.5" fill="#F97316" />
          <circle cx="12" cy="15" r="1.5" fill="#F97316" />
          <circle cx="15" cy="12" r="1.5" fill="#F97316" />
          <path d="M12 10.5v3M12 12h1.5" stroke="#F97316" strokeWidth="1.5" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M17 3l4 2v14l-4 2-9-8-4 3-2-1.5 5-3.5-5-3.5L4 6l4 3 9-6z" stroke="#38BDF8" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case 'flask':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M9 3h6M10 3v5l-5 9a2 2 0 001.7 3h10.6a2 2 0 001.7-3l-5-9V3" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7.5 14h9" stroke="#4ADE80" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'postman':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="#FB923C" strokeWidth="1.8" />
          <path d="M9 15l6-6M12 9h3v3" stroke="#FB923C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'database':
      return <Database className={`${className} text-sky-400`} aria-hidden="true" />;
    case 'layers':
      return <Layers className={`${className} text-indigo-400`} aria-hidden="true" />;
    case 'zap':
      return <Zap className={`${className} text-amber-400`} aria-hidden="true" />;
    case 'search':
      return <Search className={`${className} text-sky-400`} aria-hidden="true" />;
    case 'chart':
    case 'kpi':
      return <BarChart3 className={`${className} text-emerald-400`} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={`${className} text-indigo-400`} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={`${className} text-emerald-400`} aria-hidden="true" />;
    case 'schema':
    case 'star':
      return <Layers className={`${className} text-sky-400`} aria-hidden="true" />;
    case 'pie':
      return <PieChart className={`${className} text-indigo-400`} aria-hidden="true" />;
    case 'etl':
    case 'repeat':
      return <Repeat className={`${className} text-sky-400`} aria-hidden="true" />;
    case 'table':
      return <Table2 className={`${className} text-emerald-400`} aria-hidden="true" />;
    case 'gitbranch':
      return <GitBranch className={`${className} text-amber-400`} aria-hidden="true" />;
    case 'sliders':
      return <Sliders className={`${className} text-indigo-400`} aria-hidden="true" />;
    case 'target':
      return <Target className={`${className} text-sky-400`} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={`${className} text-emerald-400`} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={`${className} text-indigo-400`} aria-hidden="true" />;
    case 'alert':
      return <AlertTriangle className={`${className} text-amber-400`} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={`${className} text-amber-400`} aria-hidden="true" />;
    case 'lock':
      return <Lock className={`${className} text-emerald-400`} aria-hidden="true" />;
    case 'network':
      return <Network className={`${className} text-sky-400`} aria-hidden="true" />;
    case 'globe':
      return <Globe className={`${className} text-indigo-400`} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={`${className} text-emerald-400`} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={`${className} text-sky-400`} aria-hidden="true" />;
    case 'terraform':
      return <Layers className={`${className} text-indigo-400`} aria-hidden="true" />;
    case 'api':
    default:
      return <Server className={`${className} text-sky-400`} aria-hidden="true" />;
  }
}
