/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#080C16',
        surface: '#111B2C',
        accent: '#38BDF8',
        indigoAccent: '#818CF8',
        positive: '#4ADE80',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 30px -8px rgba(56, 189, 248, 0.35)',
        'glow-indigo': '0 0 30px -8px rgba(129, 140, 248, 0.35)',
      },
    },
  },
  plugins: [],
};
