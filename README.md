# Kasanaboina Kowshik — Data Analyst & Business Intelligence Portfolio

A modern, interactive, analytics-dashboard-inspired personal portfolio website built with **React.js (Vite)**, **Tailwind CSS**, **Motion**, **Recharts**, and **Lucide React**. Exclusively focused on **Data Analytics, Business Intelligence, Data Visualization, and Predictive Analytics**.

---

## Features

- **Futuristic BI Dashboard UI**: Dark (`#080C16` / `#111B2C`) and Light theme toggle, glassmorphism cards, subtle neon accents (`#38BDF8`, `#818CF8`, `#4ADE80`), Inter + JetBrains Mono typography, animated scroll progress bar, and reduced-motion support.
- **Centralized Configuration**: Update all personal details, typing roles, skills, experience, projects, certifications, resume path, and contact endpoints in one file: `src/config/portfolioConfig.js`.
- **Interactive Recharts Analytics Explorer**: Filterable bar, line, and donut charts derived from the three portfolio project datasets with responsive tooltips.
- **Dedicated Project Case Studies**: Each project features an overview, business problem, dataset description, cleaning pipeline, SQL queries, Star-Schema / ML evaluation breakdown (clearly separating Regression vs. Classification metrics), full-screen screenshot viewer, insights, and recommendations.
- **Resume Viewer & Download**: Built-in PDF modal viewer and direct download linked to `/resume/Kowshik_Data_Analyst_Resume.pdf`.
- **Certificate & Screenshot Lightbox**: Full-screen modal preview for Power BI dashboard screenshots and Forage certificates.
- **Validated Contact Form**: Supports **Formspree**, **EmailJS**, or direct `mailto:` fallback.

---

## Tech Stack

- **Frontend**: React 18, Vite 5
- **Styling**: Tailwind CSS 3.4
- **Animations**: Motion (`motion/react`)
- **Charts**: Recharts
- **Icons**: Lucide React + custom SVG technology icons

---

## Local Development Setup

### 1. Prerequisites
- Node.js 18+ and npm

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open the local URL printed in your terminal (typically `http://localhost:5173`).

### 4. Production Build
```bash
npm run build
npm run preview
```

---

## Customizing Your Content

All portfolio data lives in `src/config/portfolioConfig.js`:

1. **Profile Photo**: Place your headshot in `public/images/` (e.g., `public/images/profile.jpg`) and set `personal.profileImage = '/images/profile.jpg'` and `personal.profileImageIsPlaceholder = false`.
2. **Dashboard Screenshots & Certificates**: Replace the placeholder SVGs in `public/images/` or point `screenshot` / `thumbnail` paths in `src/config/portfolioConfig.js` to your PNG/WebP exports, and update `verificationUrl` on your Forage certificates.
3. **Resume PDF**: Located at `public/resume/Kowshik_Data_Analyst_Resume.pdf` (served at `/resume/Kowshik_Data_Analyst_Resume.pdf`).
4. **Contact Form (Formspree or EmailJS)**:
   - **Formspree**: Create a free form at [formspree.io](https://formspree.io), copy the endpoint (`https://formspree.io/f/xxxxxxx`), and set `contact.provider = 'formspree'` and `contact.formspreeEndpoint` in `src/config/portfolioConfig.js`.
   - **EmailJS**: Set `contact.provider = 'emailjs'` and fill `serviceId`, `templateId`, and `publicKey`.

---

## Deployment (GitHub & Vercel)

### Push to GitHub
```bash
git init
git add .
git commit -m "feat: initial Data Analyst portfolio website"
git branch -M main
git remote add origin https://github.com/kowshik-8790/<your-repo-name>.git
git push -u origin main
```

### Deploy to Vercel
1. Go to [vercel.com](https://vercel.com) and import your GitHub repository.
2. Framework Preset: **Vite**
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. Click **Deploy**. Your site and `/resume/Kowshik_Data_Analyst_Resume.pdf` will be live immediately.

### Deploy Directly on GitHub Pages (Included Workflow)
1. Push your code to `main` (`git push`).
2. On GitHub, open your repository **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. GitHub will automatically run `.github/workflows/deploy.yml` and publish your portfolio at `https://kowshik-8790.github.io/kowshik-portfolio/`.

### Connect Custom Domain (`kasanaboinakowshik.me`)
- **GitHub Pages**: Once you purchase `kasanaboinakowshik.me`, enter it under **Settings → Pages → Custom domain** and add GitHub Pages DNS records at your registrar.
- **Vercel**: Open **Project Settings -> Domains**, add `kasanaboinakowshik.me`, and configure the DNS `A` / `CNAME` records at your domain registrar.
