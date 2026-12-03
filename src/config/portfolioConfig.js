/**
 * Centralized Portfolio Configuration
 * ---------------------------------------------------------------------------
 * Update personal details, links, resume path, skills, experience,
 * certifications, projects, dashboard screenshots, and contact service keys
 * in this single file.
 */

export const portfolioConfig = {
  brand: {
    logoText: 'KOWSHIK.',
    siteUrl: 'https://kowshik-8790.github.io/kowshik-portfolio/',
    siteTitle: 'Kasanaboina Kowshik | Data Analyst & Business Intelligence Portfolio',
    footerTagline: 'Built with React, Tailwind CSS, Motion & Recharts — Data Analytics Edition.',
  },

  personal: {
    name: 'Kasanaboina Kowshik',
    shortName: 'Kowshik',
    profession: 'Entry-Level Data Analyst',
    university: 'Parul University',
    degree: 'B.Tech in Computer Science (Artificial Intelligence)',
    expectedGraduation: 'May 2027',
    location: 'Telangana, India',
    email: 'kasanaboinakowshik@gmail.com',
    // Keep personal phone hidden unless explicitly enabled by setting showPhone: true
    showPhone: false,
    phone: '',
    linkedin: 'https://linkedin.com/in/kasanaboina-kowshik',
    github: 'https://github.com/kowshik-8790',
    openToWork: true,
    statusText: 'Open to Internships & Entry-Level Data Analyst Roles',
    // Replace with your professional headshot in /public/images/ (e.g., './images/kowshik-profile.jpg')
    profileImage: './images/profile-placeholder.svg',
    profileImageIsPlaceholder: true,
  },

  hero: {
    greeting: "Hello, I'm Kasanaboina Kowshik.",
    typingRoles: [
      'Data Analyst',
      'Business Intelligence Enthusiast',
      'Power BI Dashboard Developer',
      'SQL & Python Developer',
      'Data Visualization Enthusiast',
    ],
    tagline:
      'Transforming raw data into actionable insights through analytics, visualization and business intelligence.',
    // Sample BI telemetry shown in the Hero mini-dashboard widget (clearly labeled as project summary)
    heroTelemetry: [
      { quarter: 'Q1', volume: 22.1, margin: 18.6 },
      { quarter: 'Q2', volume: 24.2, margin: 18.4 },
      { quarter: 'Q3', volume: 26.1, margin: 18.0 },
      { quarter: 'Q4', volume: 30.5, margin: 17.4 },
      { quarter: 'Q1*', volume: 23.8, margin: 18.3 },
      { quarter: 'Q4*', volume: 34.2, margin: 17.4 },
    ],
  },

  resume: {
    filePath: './resume/Kowshik_Data_Analyst_Resume.pdf',
    fileName: 'Kowshik_Data_Analyst_Resume.pdf',
    lastUpdated: 'Resume PDF Linked',
  },

  kpis: [
    {
      id: 'records',
      value: 25000,
      suffix: '+',
      label: 'Records Analyzed',
      sublabel: 'Across 3 Portfolio Datasets',
      category: 'Project Dataset Metric',
      accent: 'sky',
    },
    {
      id: 'projects',
      value: 3,
      suffix: '',
      label: 'Key Analytics Projects',
      sublabel: 'BI, Credit Risk & Predictive ML',
      category: 'Portfolio Scope',
      accent: 'indigo',
    },
    {
      id: 'dax',
      value: 25,
      suffix: '+',
      label: 'DAX Measures Built',
      sublabel: 'MoM, YoY & Margin Health KPIs',
      category: 'BI Engineering',
      accent: 'green',
    },
    {
      id: 'forage',
      value: 2,
      suffix: '',
      label: 'Forage Simulations',
      sublabel: 'Deloitte & Tata Credentials',
      category: 'Verified Simulation',
      accent: 'sky',
    },
  ],

  kpiDisclaimer:
    'Metrics above reflect portfolio project datasets (12,000+ retail transactions, 10,000+ loan applications, 2,500+ academic records) and completed Forage virtual job simulations—not commercial employment figures.',

  about: {
    headline: 'Bridging Raw Data, Relational Warehousing & Executive Storytelling',
    paragraphs: [
      'I am a final-year B.Tech Computer Science (Artificial Intelligence) student at Parul University, graduating in May 2027, with a sharp focus on Data Analytics, Business Intelligence, Data Visualization, and Predictive Analytics.',
      'Across my hands-on projects and virtual simulations, I work end-to-end across the analytics lifecycle: ingesting messy CSV and Excel sources with Python (Pandas/NumPy), cleaning and validating records, designing Star-Schema dimensional models in MySQL and SQLite, and authoring 25+ custom DAX measures inside Power BI.',
      'I enjoy translating complex multi-table datasets into clear executive dashboards, automated Excel workbooks, and reproducible statistical findings that help decision-makers recover margins, control credit risk, and act early on emerging trends.',
    ],
    highlights: [
      { label: 'Data Modeling', value: 'Star-Schema (Fact & Dimension Tables)' },
      { label: 'BI & Reporting', value: 'Power BI, 25+ DAX Measures, Advanced Excel' },
      { label: 'Querying & ETL', value: 'MySQL 8.0, SQLite, Python (Pandas & NumPy)' },
      { label: 'Predictive ML', value: 'Scikit-Learn Regression, Classification & Anomaly Checks' },
    ],
  },

  skillCategories: [
    {
      id: 'programming-querying',
      title: 'Programming & Querying',
      accent: 'sky',
      description: 'Relational querying, window analytics, CTEs, and scripted data workflows.',
      skills: [
        { name: 'Python', icon: 'python' },
        { name: 'SQL', icon: 'sql' },
        { name: 'MySQL 8.0', icon: 'mysql' },
        { name: 'SQLite', icon: 'sqlite' },
        { name: 'Joins & CTEs', icon: 'database' },
        { name: 'Window Functions', icon: 'layers' },
        { name: 'Query Optimization', icon: 'zap' },
      ],
    },
    {
      id: 'data-analysis',
      title: 'Data Analysis',
      accent: 'indigo',
      description: 'Exploratory analysis, statistical validation, and reproducible ETL cleaning.',
      skills: [
        { name: 'Pandas', icon: 'pandas' },
        { name: 'NumPy', icon: 'numpy' },
        { name: 'Exploratory Data Analysis', icon: 'search' },
        { name: 'Statistical Analysis', icon: 'chart' },
        { name: 'Data Cleaning', icon: 'sparkles' },
        { name: 'Data Validation', icon: 'shield' },
      ],
    },
    {
      id: 'business-intelligence',
      title: 'Business Intelligence',
      accent: 'green',
      description: 'Dimensional modeling, executive KPI design, and interactive visual reporting.',
      skills: [
        { name: 'Power BI', icon: 'powerbi' },
        { name: 'DAX Measures', icon: 'dax' },
        { name: 'Data Modeling', icon: 'schema' },
        { name: 'Star-Schema', icon: 'star' },
        { name: 'KPI Reporting', icon: 'kpi' },
        { name: 'Data Visualization', icon: 'pie' },
      ],
    },
    {
      id: 'advanced-excel',
      title: 'Excel',
      accent: 'green',
      description: 'Automated multi-sheet executive workbooks, lookups, and scenario modeling.',
      skills: [
        { name: 'Pivot Tables', icon: 'excel' },
        { name: 'Power Query', icon: 'etl' },
        { name: 'XLOOKUP', icon: 'search' },
        { name: 'INDEX / MATCH', icon: 'table' },
        { name: 'Nested IFs', icon: 'gitbranch' },
        { name: 'What-If Analysis', icon: 'sliders' },
      ],
    },
    {
      id: 'tools',
      title: 'Tools & Ecosystem',
      accent: 'sky',
      description: 'Version control, interactive web apps, and REST API testing.',
      skills: [
        { name: 'Git', icon: 'git' },
        { name: 'GitHub', icon: 'github' },
        { name: 'VS Code', icon: 'vscode' },
        { name: 'Flask', icon: 'flask' },
        { name: 'Postman', icon: 'postman' },
        { name: 'REST APIs', icon: 'api' },
      ],
    },
  ],

  experience: [
    {
      id: 'deloitte-forage',
      role: 'Data Analytics Job Simulation',
      organization: 'Deloitte',
      platform: 'Forage',
      type: 'Virtual Job Simulation (Non-Employment Credential)',
      completedDate: 'July 29, 2025',
      location: 'Remote / Virtual Program',
      summary:
        'Completed Deloitte’s practical Data Analytics job simulation on Forage, executing end-to-end exploratory data analysis, data validation, anomaly detection, and executive BI dashboard storytelling.',
      highlights: [
        'Performed exploratory data analysis (EDA) and structured data validation across simulated client transaction datasets to isolate operational anomalies and improve reporting accuracy.',
        'Applied statistical checks and anomaly detection workflows to surface outliers, missing fields, and delinquency indicators.',
        'Engineered executive BI dashboard views and concise statistical summaries tailored for non-technical leadership stakeholders.',
      ],
      skills: ['Exploratory Data Analysis', 'Data Validation', 'Anomaly Detection', 'Executive BI Dashboards', 'Statistical Reporting'],
      certificateId: 'deloitte-forage-cert',
      certificateImage: './images/deloitte-certificate.png',
      certificatePdf: './certificates/Deloitte_Data_Analytics_Certificate.pdf',
    },
  ],

  projects: [
    {
      id: 'sales-performance-bi',
      title: 'Sales Performance & Business Intelligence Dashboard',
      category: 'Business Intelligence',
      tagline: 'Star-Schema retail warehouse & Power BI executive suite tracking $28.8M in multi-year sales.',
      datasetBadge: 'Project Dataset: 12,000+ Transaction Records',
      technologies: ['Python', 'Pandas', 'NumPy', 'MySQL 8.0', 'Power BI', 'Advanced Excel', 'DAX'],
      screenshot: './images/sales-dashboard-placeholder.svg',
      screenshotIsPlaceholder: true,
      githubUrl: 'https://github.com/kowshik-8790/Sales-analysis-Dashboard',
      liveUrl: null, // Set live Power BI / web URL here if published later
      liveNote: 'Power BI Desktop (.pbix) & Local Python/MySQL Pipeline (No public Power BI Service link)',
      keyMetrics: [
        { label: 'Records Analyzed', value: '12,000+', tone: 'sky' },
        { label: 'Regions Covered', value: '4 Regions', tone: 'indigo' },
        { label: 'Sales Volume', value: '$28.8M', tone: 'sky' },
        { label: 'Operating Profit', value: '$5.16M', tone: 'green' },
        { label: 'DAX Measures', value: '25+', tone: 'indigo' },
        { label: 'Projected Margin Recovery', value: '$420K+', tone: 'green' },
      ],
      caseStudy: {
        overview:
          'An end-to-end enterprise sales performance analytics solution combining a Python ETL pipeline, a normalized MySQL 8.0 Star-Schema data warehouse, 25+ custom Power BI DAX measures, and automated multi-sheet Excel executive workbooks.',
        businessProblem:
          'Multi-year retail transactions across four U.S. regions (West, Central, South, East) exhibited uneven profitability despite strong top-line revenue growth. Leadership lacked visibility into whether regional margin compression stemmed from shipping costs, product mix, or unmonitored promotional discounting.',
        datasetDescription:
          '12,000+ raw multi-year retail order records (2023–2025) spanning 7,994 distinct orders and 66,278 units sold across Technology, Furniture, and Office Supplies categories, enriched with customer segments, regional territories, shipping SLAs, and discount bands.',
        dataCleaning: [
          'Normalized mixed date string formats into ISO calendar keys linked to a dedicated dim_date table.',
          'Parsed currency strings, clipped extreme numeric outliers, and deduplicated overlapping order line entries in Pandas.',
          'Validated referential integrity across foreign keys before loading into MySQL 8.0 and SQLite.',
        ],
        sqlAndEda: {
          description:
            'Authored analytical SQL scripts utilizing CTEs and window functions (LAG, rolling 3-month averages, NTILE) to track MoM/YoY growth, regional discount leakage, and customer RFM segmentation.',
          snippetTitle: 'sql/03_kpi_analysis.sql — MoM Revenue & Rolling 3M Average',
          code: `WITH monthly_metrics AS (
    SELECT d.year, d.month, d.month_year,
           ROUND(SUM(f.sales), 2) AS monthly_revenue,
           ROUND((SUM(f.profit) / SUM(f.sales)) * 100, 2) AS monthly_margin_pct
    FROM fact_sales f
    JOIN dim_date d ON f.order_date = d.date_id
    GROUP BY d.year, d.month, d.month_year
)
SELECT month_year, monthly_revenue, monthly_margin_pct,
       ROUND(((monthly_revenue - LAG(monthly_revenue) OVER (ORDER BY year, month))
         / NULLIF(LAG(monthly_revenue) OVER (ORDER BY year, month), 0)) * 100, 2) AS mom_growth_pct,
       ROUND(AVG(monthly_revenue) OVER (
         ORDER BY year, month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
       ), 2) AS rolling_3m_avg_revenue
FROM monthly_metrics;`,
        },
        modeling: {
          title: 'Star-Schema Data Model & 25+ DAX Measures',
          details: [
            'Modeled central fact_sales table connected via single-directional 1:* relationships to dim_customers, dim_products, dim_regions, and dim_date.',
            'Built 25+ DAX measures for Total Revenue, Net Profit, Profit Margin %, MoM/YoY Growth %, Rolling 3M Revenue, and Dynamic Margin Health status indicators.',
            'Automated multi-tab Excel reporting with XLOOKUP, INDEX/MATCH, Pivot Tables, and conditional margin alerts.',
          ],
        },
        insights: [
          'Overall portfolio generated $28.80M in sales and $5.16M in operating profit (17.92% blended margin).',
          'West ($9.51M, 21.73% margin) and East ($4.93M, 21.07% margin) strongly outperformed Central (14.50%) and South (14.13%).',
          'Excessive discretionary promotional discounts (averaging ~27.3%–27.6%) in Central and South compressed margins on high-volume SKUs like MacBook Pro 14 M3 (7.99% margin).',
        ],
        recommendations: [
          'Enforce promotional discount governance capping rep-level discounts at 15% in Central and South to recover an estimated $420,000+ in annual operating margin.',
          'Bundle discount-sensitive hardware SKUs with high-margin accessories and ergonomic furniture (22%–24% margin) to lift blended deal profitability.',
          'Optimize fulfillment routing—60% of shipments averaged 7.3 days—by targeting regional cross-dock hubs to cut transit SLAs below 4.5 days.',
        ],
        chartDataNote: 'Derived from project dataset aggregations (sales-data-analysis-dashboard).',
        regionalChart: [
          { region: 'West', revenueM: 9.51, profitM: 2.07, margin: 21.73, avgDiscount: 21.5 },
          { region: 'Central', revenueM: 7.62, profitM: 1.10, margin: 14.50, avgDiscount: 27.3 },
          { region: 'South', revenueM: 6.73, profitM: 0.95, margin: 14.13, avgDiscount: 27.6 },
          { region: 'East', revenueM: 4.93, profitM: 1.04, margin: 21.07, avgDiscount: 21.4 },
        ],
        trendChart: [
          { period: '2023-Q1', revenueM: 2.05, margin: 19.27 },
          { period: '2023-Q4', revenueM: 2.75, margin: 17.78 },
          { period: '2024-Q1', revenueM: 2.21, margin: 18.64 },
          { period: '2024-Q4', revenueM: 3.05, margin: 17.41 },
          { period: '2025-Q1', revenueM: 2.38, margin: 18.28 },
          { period: '2025-Q4', revenueM: 3.42, margin: 17.35 },
        ],
      },
    },
    {
      id: 'bank-loan-credit-risk',
      title: 'Bank Loan Credit Risk & Underwriting Analytics',
      category: 'Risk Analytics',
      tagline: 'Portfolio risk & underwriting BI analysis across 10,000+ loan applications ($190.8M funded).',
      datasetBadge: 'Project Dataset: 10,000+ Loan Applications',
      technologies: ['Python', 'Pandas', 'MySQL', 'Power BI', 'Advanced Excel', 'SQLite'],
      screenshot: './images/loan-dashboard-placeholder.svg',
      screenshotIsPlaceholder: true,
      githubUrl: 'https://github.com/kowshik-8790/Bank-Loan-Risk-Analysis',
      liveUrl: null,
      liveNote: 'Power BI Desktop (.pbix) & Local SQLite/MySQL Analytics Suite (No public Power BI Service link)',
      keyMetrics: [
        { label: 'Applications Reviewed', value: '10,000+', tone: 'sky' },
        { label: 'Funded Portfolio', value: '$190.8M', tone: 'indigo' },
        { label: 'Approval Rate', value: '96.85%', tone: 'green' },
        { label: 'Avg Funded Loan', value: '$19,702', tone: 'sky' },
        { label: 'Portfolio Default Rate', value: '13.83%', tone: 'indigo' },
        { label: 'Grades E & F Default', value: '34%–42%', tone: 'green' },
      ],
      caseStudy: {
        overview:
          'A credit portfolio & underwriting analytics platform built with Python, MySQL/SQLite Star-Schema modeling, Power BI drill-through dashboards, and styled Excel executive reports to quantify approval velocity, charge-off severity, FICO bands, and Debt-to-Income (DTI) exposure.',
        businessProblem:
          'With a high 96.85% loan approval rate across $190.82M in funded principal, credit losses reached $18.19M (13.83% portfolio default rate). Risk officers needed granular grade-by-grade and DTI segmentation to tighten subprime underwriting without choking prime lending volume.',
        datasetDescription:
          '10,000+ historical loan applications (9,685 approved, 315 rejected) containing borrower annual income ($72.9K average), FICO scores, Debt-to-Income ratios (24.06% average), loan grades A–F, funded amounts, cash recoveries ($168.83M collected), and charge-off statuses.',
        dataCleaning: [
          'Sanitized percentage strings (interest rates, DTI), currency amounts, and missing employment length entries in Python/Pandas.',
          'Classified loans into Good Loans (Fully Paid & Current: $164.22M) versus Bad Loans (Charged Off / Default: $26.60M).',
          'Created FICO tier buckets, DTI risk brackets, and Star-Schema tables (fact_loans, dim_borrowers, dim_geography, dim_date).',
        ],
        sqlAndEda: {
          description:
            'Executed credit stratification queries in MySQL 8.0 and SQLite using conditional aggregation and NTILE(4) quartiles to isolate loss concentration across grades A through F.',
          snippetTitle: 'sql/05_portfolio_risk_segmentation.sql — Risk Grade Stratification (A–F)',
          code: `SELECT
    f.grade,
    COUNT(f.application_id) AS loans_funded,
    ROUND(SUM(f.funded_amount), 2) AS capital_deployed,
    ROUND(AVG(f.fico_score), 1) AS avg_fico,
    SUM(f.is_default) AS charged_off_loans,
    ROUND((SUM(f.is_default) / COUNT(f.application_id)) * 100, 2) AS default_rate_pct,
    ROUND(SUM(f.net_loss_amount), 2) AS realized_loss
FROM fact_loans f
WHERE f.is_approved = 1
GROUP BY f.grade
ORDER BY f.grade ASC;`,
        },
        modeling: {
          title: 'Credit KPI Warehouse & Drill-Through Architecture',
          details: [
            'Built 25+ credit underwriting DAX measures tracking Approval %, Rejection %, Funded Capital, Average Loan ($19,702), Default %, and Net Loss Severity.',
            'Designed interactive Power BI slicers by credit grade, home ownership, verification status, and loan purpose with drill-through borrower tables.',
            'Generated automated multi-tab Excel underwriting packs for portfolio review.',
          ],
        },
        insights: [
          'Subprime Grades E (34.66% default rate) and F (42.34% default rate) accounted for only 6.88% of funded volume yet generated 21.8% ($3.96M) of total credit losses.',
          'Applicants with Debt-to-Income (DTI) > 30% experienced a 2.87x higher default rate compared to low-DTI borrowers (<15%).',
          'Mortgage holders demonstrated significantly lower default incidence (11.4%) than renters (16.9%).',
        ],
        recommendations: [
          'Raise minimum underwriting FICO threshold from 580 to 620, eliminating an estimated 62% of severe Grade E/F defaults while impacting only ~6.8% of origination volume.',
          'Enforce a hard 30% front-end DTI cap on unsecured personal loans or require secondary income verification.',
          'Implement risk-adjusted pricing tiers and automated early-warning triggers in Power BI for Grades D–F.',
        ],
        chartDataNote: 'Derived from project dataset aggregations (bank-loan-risk-analysis).',
        gradeChart: [
          { grade: 'Grade A', defaultRate: 4.07, fundedM: 43.74, avgFico: 798.8 },
          { grade: 'Grade B', defaultRate: 8.94, fundedM: 58.00, avgFico: 730.2 },
          { grade: 'Grade C', defaultRate: 16.32, fundedM: 48.49, avgFico: 685.3 },
          { grade: 'Grade D', defaultRate: 24.74, fundedM: 27.71, avgFico: 650.8 },
          { grade: 'Grade E', defaultRate: 34.66, fundedM: 10.36, avgFico: 621.4 },
          { grade: 'Grade F', defaultRate: 42.34, fundedM: 2.52, avgFico: 599.2 },
        ],
        qualitySplit: [
          { name: 'Good Loans (Paid & Current)', value: 164.22 },
          { name: 'Bad Loans (Charged Off)', value: 26.60 },
        ],
      },
    },
    {
      id: 'student-academic-prediction',
      title: 'Student Academic Performance Prediction Application',
      category: 'Predictive Analytics',
      tagline: 'Dual-task Gradient Boosting ML & Flask analytics app for score prediction, risk alerts & batch CSV scoring.',
      datasetBadge: 'Project Dataset: 2,500+ Academic Records',
      technologies: ['Python', 'Scikit-Learn', 'Flask', 'SQLite', 'HTML', 'CSS', 'REST APIs'],
      screenshot: './images/student-ml-placeholder.svg',
      screenshotIsPlaceholder: true,
      githubUrl: 'https://github.com/kowshik-8790/Student-Performance-Prediction',
      liveUrl: null,
      liveNote: 'Local Flask + SQLite ML Web Application (Configurable if deployed)',
      keyMetrics: [
        { label: 'Records Analyzed', value: '2,500+', tone: 'sky' },
        { label: 'Model Pipeline', value: 'Gradient Boosting', tone: 'indigo' },
        { label: 'Classification Acc.', value: '85.6%*', tone: 'green' },
        { label: '5-Fold CV R² (Regr.)', value: '85.91%*', tone: 'indigo' },
        { label: 'ROC-AUC (Classif.)', value: '93.97%*', tone: 'green' },
        { label: 'Batch & Audit DB', value: 'CSV + SQLite', tone: 'sky' },
      ],
      caseStudy: {
        overview:
          'An end-to-end predictive analytics web application built with Scikit-Learn, Flask, SQLite, and Chart.js. The system runs two clearly separated supervised learning tasks on student behavioral and academic attributes: continuous final exam score prediction (regression) and passing vs. at-risk student identification (binary classification), paired with anomaly detection and SQLite audit logging.',
        businessProblem:
          'Educators often identify struggling students only after final exams conclude. Academic advisors needed an early-warning analytics tool capable of estimating expected exam scores, flagging at-risk cohorts, and spotting behavioral anomalies (e.g., high prior performers suddenly dropping) from attendance and study patterns.',
        datasetDescription:
          '2,500+ structured student academic records (2,000 train / 500 holdout test split) capturing previous exam scores, attendance rate, weekly study hours, tutoring sessions, sleep hours, parental education level, extracurricular participation, and internet access.',
        dataCleaning: [
          'Applied Scikit-Learn ColumnTransformer pipelines with StandardScaler for numerical features and OneHotEncoder for categorical demographics.',
          'Validated feature ranges (0–100% attendance, realistic study/sleep bounds) prior to model training and API inference.',
          'Logged every individual and batch CSV prediction into SQLite (student_records.db) for longitudinal auditability.',
        ],
        sqlAndEda: {
          description:
            'Analyzed correlations between prior scores, attendance, weekly study hours, and outcomes, plus SQLite schema queries powering historical cohort monitoring.',
          snippetTitle: 'database/schema.sql — Prediction Audit & Risk Tracking',
          code: `SELECT
    predicted_grade,
    COUNT(*) AS student_count,
    ROUND(AVG(attendance_rate), 2) AS avg_attendance,
    ROUND(AVG(study_hours_per_week), 2) AS avg_study_hours,
    SUM(CASE WHEN is_anomaly = 1 THEN 1 ELSE 0 END) AS flagged_anomalies
FROM prediction_logs
GROUP BY predicted_grade
ORDER BY predicted_grade ASC;`,
        },
        modeling: {
          title: 'Separated Regression vs. Classification Task Evaluation (Editable Project Benchmarks)',
          note:
            'Task separation: Numeric score forecasting uses Regression metrics (R², MAE, RMSE), while Pass vs. At-Risk detection uses Classification metrics (Accuracy, Precision, Recall, F1, ROC-AUC). Values below come from models/model_metrics.json in the project repo and are editable in portfolioConfig.js if re-validated on external data.',
          regressionMetrics: [
            { metric: 'Holdout Test R²', value: '84.53%' },
            { metric: '5-Fold CV Mean R²', value: '85.91%' },
            { metric: 'Mean Absolute Error (MAE)', value: '3.58 marks' },
            { metric: 'Root Mean Squared Error (RMSE)', value: '4.39 marks' },
          ],
          classificationMetrics: [
            { metric: 'Test Accuracy', value: '85.60%' },
            { metric: 'Precision', value: '85.71%' },
            { metric: 'Recall', value: '87.02%' },
            { metric: 'F1-Score', value: '86.36%' },
            { metric: 'ROC-AUC Score', value: '93.97%' },
          ],
          details: [
            'Trained and compared Gradient Boosting pipelines with 5-fold cross-validation across 2,500 records (500-sample holdout test set).',
            'Built real-time anomaly detection rules flagging sudden drops against historical exam performance.',
            'Exposed /api/predict and /api/metrics REST endpoints plus bulk CSV cohort upload in Flask.',
          ],
        },
        insights: [
          'Previous exam score carried the largest feature importance (63.89%), followed by weekly study hours (18.31%) and attendance rate (8.83%).',
          'Separating score regression (MAE 3.58 marks) from pass/at-risk classification (93.97% ROC-AUC) gave educators both exact score forecasts and high-recall risk alerts.',
          'Batch CSV upload and SQLite persistence enabled rapid cohort-level screening rather than one-off manual checks.',
        ],
        recommendations: [
          'Trigger automated advisor outreach whenever predicted score falls below threshold or anomaly rules detect >15% drop from prior exam score.',
          'Validate the Gradient Boosting pipeline periodically against real institutional semester cohorts to recalibrate thresholds.',
          'Prioritize attendance and structured weekly study coaching, which together explain ~27.1% of model importance beyond prior scores.',
        ],
        chartDataNote: 'Metrics & feature importances from project models/model_metrics.json (editable benchmark values).',
        featureImportanceChart: [
          { feature: 'Previous Score', importance: 63.89 },
          { feature: 'Study Hours / Wk', importance: 18.31 },
          { feature: 'Attendance Rate', importance: 8.83 },
          { feature: 'Sleep Hours', importance: 2.80 },
          { feature: 'Tutoring Sessions', importance: 2.07 },
          { feature: 'Demographics / Other', importance: 4.10 },
        ],
      },
    },
  ],

  certifications: [
    {
      id: 'tata-forage-cert',
      title: 'Data Visualisation: Empowering Business with Effective Insights',
      issuer: 'Tata Group',
      platform: 'Forage',
      completedDate: 'January 31, 2025',
      credentialType: 'Virtual Experience Certificate',
      verificationUrl: '', // Add official Forage verification URL when available
      verificationCode: 'Enrolment Code: R8TcqC98qbjc2c5pn',
      thumbnail: './images/tata-certificate.png',
      pdfUrl: './certificates/Tata_Data_Visualisation_Certificate.pdf',
      thumbnailIsPlaceholder: false,
      skills: ['Business Framing', 'Visual Selection', 'Executive Storytelling', 'Insight Communication'],
    },
    {
      id: 'deloitte-forage-cert',
      title: 'Deloitte Data Analytics Job Simulation',
      issuer: 'Deloitte',
      platform: 'Forage',
      completedDate: 'July 29, 2025',
      credentialType: 'Virtual Job Simulation Certificate',
      verificationUrl: '', // Add official Forage verification URL when available
      verificationCode: 'Enrolment Code: 6Qumo5QXnCzCy3uXz',
      thumbnail: './images/deloitte-certificate.png',
      pdfUrl: './certificates/Deloitte_Data_Analytics_Certificate.pdf',
      thumbnailIsPlaceholder: false,
      skills: ['EDA', 'Data Validation', 'Anomaly Detection', 'Executive BI Dashboards', 'Statistical Reporting'],
    },
  ],

  education: [
    {
      id: 'parul-university',
      institution: 'Parul University',
      degree: 'B.Tech in Computer Science (Artificial Intelligence)',
      location: 'Vadodara, Gujarat',
      period: 'Expected Graduation: May 2027',
      scoreLabel: 'Final-Year Undergraduate',
      description:
        'Focused on Computer Science fundamentals, Artificial Intelligence, Relational Databases (SQL), Statistical Analysis, Python Programming, and Applied Machine Learning.',
    },
    {
      id: 'tsbie-intermediate',
      institution: 'Telangana State Board of Intermediate Education',
      degree: 'Class XII (Senior Secondary)',
      location: 'Telangana, India',
      period: 'Completed: 2023',
      scoreLabel: 'Score: 81%',
      description:
        'Built strong quantitative foundations in Mathematics, Analytical Reasoning, and Sciences prior to pursuing B.Tech in Computer Science (AI).',
    },
  ],

  contact: {
    // Supported providers: 'formspree' | 'emailjs' | 'mailto'
    // 1) For Formspree: set provider: 'formspree' and paste your endpoint ID (e.g. 'https://formspree.io/f/yourFormId')
    // 2) For EmailJS: set provider: 'emailjs' and fill serviceId, templateId, publicKey
    // 3) Otherwise falls back cleanly to opening the user's email client with prefilled details
    provider: 'formspree',
    formspreeEndpoint: '',
    emailjs: {
      serviceId: '',
      templateId: '',
      publicKey: '',
    },
    responseNote: 'Typically responds within 24 hours for internships and entry-level Data Analyst roles.',
  },

  // Dedicated Career Page 2: AWS Cloud Engineer (#/aws-cloud)
  awsCareer: {
    id: 'aws-cloud',
    label: 'AWS Cloud Engineer',
    personal: {
      profession: 'Aspiring AWS Cloud Engineer',
      statusText: 'Open to Internships & Entry-Level AWS Cloud / Support Roles',
    },
    hero: {
      eyebrow: 'AWS Cloud Infrastructure • Security • Automation',
      greeting: "Hello, I'm Kasanaboina Kowshik.",
      typingRoles: [
        'AWS Cloud Engineer',
        'Cloud Infrastructure Builder',
        'VPC & IAM Security Enthusiast',
        'Linux & Bash Automation Developer',
        'Terraform & CloudFormation Builder',
      ],
      tagline:
        'Designing, provisioning, and securing resilient cloud infrastructure on Amazon Web Services with Linux, Python, and Infrastructure as Code.',
    },
    resume: {
      filePath: './resume/Kowshik_AWS_Cloud_Resume.pdf',
      fileName: 'Kowshik_AWS_Cloud_Resume.pdf',
      modalTitle: 'Kasanaboina Kowshik — AWS Cloud Engineer Resume',
    },
    about: {
      paragraphs: [
        'I am a final-year B.Tech Computer Science (Artificial Intelligence) student at Parul University, graduating in May 2027, with hands-on experience designing, provisioning, and securing scalable cloud infrastructure on Amazon Web Services (AWS).',
        'Across my cloud architecture projects, I work with EC2 Linux compute, VPC networking and stateful Security Groups, least-privilege IAM roles, private S3 origins behind CloudFront with Origin Access Control (OAC), Route 53 DNS, Application Load Balancers, and Auto Scaling Groups.',
        'I enjoy automating deployments with AWS CloudFormation, HashiCorp Terraform, Bash shell scripting, and Python (Boto3), while enforcing security best practices such as IMDSv2 and zero hardcoded credentials.',
      ],
      snapshot: {
        targetRoles: 'Cloud Support Associate • Junior AWS Cloud Engineer • Cloud Operations Intern',
      },
    },
    skillCategories: [
      {
        id: 'aws-services',
        title: 'Amazon Web Services',
        accent: 'sky',
        description: 'Core compute, storage, load balancing, edge routing, and cloud observability.',
        skills: [
          { name: 'EC2', icon: 'cloud' },
          { name: 'S3', icon: 'database' },
          { name: 'IAM', icon: 'lock' },
          { name: 'VPC', icon: 'network' },
          { name: 'ALB & Auto Scaling', icon: 'layers' },
          { name: 'CloudFront & Route 53', icon: 'globe' },
          { name: 'CloudWatch', icon: 'chart' },
          { name: 'Lambda & RDS', icon: 'zap' },
        ],
      },
      {
        id: 'cloud-security',
        title: 'Cloud Security & Networking',
        accent: 'indigo',
        description: 'Least-privilege access, perimeter hardening, and encrypted edge delivery.',
        skills: [
          { name: 'Security Groups & NACLs', icon: 'shield' },
          { name: 'Public / Private Subnets', icon: 'network' },
          { name: 'Origin Access Control (OAC)', icon: 'lock' },
          { name: 'IAM Least Privilege', icon: 'shield' },
          { name: 'SSL / TLS & ACM', icon: 'lock' },
          { name: 'SSH & DNS', icon: 'terminal' },
        ],
      },
      {
        id: 'iac-automation',
        title: 'Infrastructure as Code & Linux',
        accent: 'green',
        description: 'Reproducible templates, Linux server administration, and scripted deployments.',
        skills: [
          { name: 'AWS CloudFormation', icon: 'cloud' },
          { name: 'Terraform', icon: 'terraform' },
          { name: 'Linux (Ubuntu / AL2023)', icon: 'terminal' },
          { name: 'Bash Scripting', icon: 'terminal' },
          { name: 'Nginx & Gunicorn', icon: 'api' },
          { name: 'Systemd Daemons', icon: 'cpu' },
        ],
      },
      {
        id: 'aws-programming',
        title: 'Programming & Databases',
        accent: 'sky',
        description: 'Backend automation scripts, relational schemas, and RESTful health endpoints.',
        skills: [
          { name: 'Python (Boto3)', icon: 'python' },
          { name: 'SQL & MySQL', icon: 'mysql' },
          { name: 'SQLite', icon: 'sqlite' },
          { name: 'Flask & REST APIs', icon: 'flask' },
        ],
      },
      {
        id: 'aws-tools',
        title: 'Tools & Version Control',
        accent: 'indigo',
        description: 'Source control, CLI tooling, and automated endpoint testing.',
        skills: [
          { name: 'Git', icon: 'git' },
          { name: 'GitHub', icon: 'github' },
          { name: 'AWS CLI', icon: 'terminal' },
          { name: 'VS Code', icon: 'vscode' },
          { name: 'Postman', icon: 'postman' },
        ],
      },
    ],
    projects: [
      {
        id: 'flask-aws-ec2',
        title: 'Flask Web Application Deployment on AWS',
        category: 'Compute & Security',
        tagline:
          'Production-grade Flask WSGI stack behind Nginx, Gunicorn, Systemd, IAM instance profiles, and stateful Security Groups on Amazon EC2.',
        datasetBadge: 'Architecture: Client → SG → Nginx → Gunicorn → Flask',
        technologies: ['AWS EC2', 'IAM Roles', 'Security Groups', 'Nginx', 'Gunicorn', 'Systemd', 'Python'],
        screenshot: './images/aws-ec2-flask.svg',
        screenshotIsPlaceholder: true,
        githubUrl: 'https://github.com/kowshik-8790/Flask-AWS-EC2-Deployment',
        liveUrl: null,
        liveNote: 'AWS EC2 Ubuntu Deployment & Automated Bash/Python Verification Suite',
        keyMetrics: [
          { label: 'WSGI Architecture', value: 'Nginx + Gunicorn', tone: 'sky' },
          { label: 'Process Recovery', value: 'Systemd Daemon', tone: 'green' },
          { label: 'Access Control', value: 'IAM + SG Rules', tone: 'indigo' },
        ],
        caseStudy: {
          overview:
            'Architected and deployed a production-ready Python Flask web application on Amazon EC2 (Ubuntu Linux) behind an Nginx reverse proxy and Gunicorn WSGI server managed by Linux Systemd.',
          businessProblem:
            'Running Flask directly with its built-in development server exposes applications to single-threaded bottlenecks, silent process crashes, and overly permissive network ports.',
          datasetDescription:
            'Cloud compute stack running Ubuntu Linux on Amazon EC2 with stateful Security Groups (HTTP 80, HTTPS 443, restricted SSH 22), IAM instance profiles, and an ALB-ready /health JSON endpoint.',
          dataCleaning: [
            'Configured stateful Security Group rules restricting SSH (port 22) strictly to admin IP ranges while routing web traffic through Nginx on ports 80/443.',
            'Attached an AWS IAM Instance Profile so EC2 interacts with CloudWatch Logs and S3 without any hardcoded credentials.',
            'Engineered a Systemd service unit with Restart=always for automatic crash recovery and boot persistence.',
          ],
          sqlAndEda: {
            description:
              'Automated deployment (scripts/deploy.sh) and Python availability test suite (scripts/test_availability.py) validating response status codes, latency, and /health JSON liveness contracts.',
            snippetTitle: 'Architecture Flow & Systemd / Nginx Verification',
            code: `Client -> AWS Internet Gateway -> Stateful Security Group (80/443, SSH:22)
       -> Nginx Reverse Proxy (static /static/ caching + X-Forwarded-Proto)
       -> Gunicorn WSGI (127.0.0.1:5000, 4 sync workers)
       -> Systemd Daemon (Restart=always) -> Flask 3.0 (/health, /api/diagnostics)`,
          },
          modeling: {
            title: 'Security Hardening & Reliability Controls',
            details: [
              'Zero hardcoded AWS secrets: temporary STS credentials issued via EC2 IAM Instance Profile.',
              'Nginx reverse proxy shields Gunicorn loopback socket (127.0.0.1:5000) from direct public exposure.',
              'Version-controlled deployment scripts, environment templates, and troubleshooting runbook in GitHub.',
            ],
          },
          insights: [
            'Separating Nginx static caching from Gunicorn worker threads significantly improved concurrency and response stability.',
            'Dedicated /health JSON probe endpoints allow seamless promotion behind an Application Load Balancer.',
          ],
          recommendations: [
            'Terminate HTTPS/TLS at an Application Load Balancer using AWS Certificate Manager (ACM) for production domains.',
            'Forward Systemd journald logs directly to Amazon CloudWatch Logs via the unified CloudWatch Agent.',
          ],
        },
      },
      {
        id: 'static-website-aws',
        title: 'Static Website Hosting on AWS',
        category: 'Edge & Storage',
        tagline:
          'Global static delivery using private Amazon S3, CloudFront CDN with Origin Access Control (OAC), Route 53 DNS, ACM TLS, CloudFormation & Terraform.',
        datasetBadge: 'IaC: CloudFormation & Terraform + OAC SigV4',
        technologies: ['Amazon S3', 'CloudFront', 'Route 53', 'AWS IAM', 'ACM', 'CloudFormation', 'Terraform'],
        screenshot: './images/aws-s3-cloudfront.svg',
        screenshotIsPlaceholder: true,
        githubUrl: 'https://github.com/kowshik-8790/Static-Website-Hosting-AWS',
        liveUrl: null,
        liveNote: 'Dual CloudFormation & Terraform IaC Repository + Boto3/Bash Deployer',
        keyMetrics: [
          { label: 'Origin Security', value: 'Private S3 + OAC', tone: 'green' },
          { label: 'Edge Network', value: 'CloudFront CDN', tone: 'sky' },
          { label: 'IaC Templates', value: 'CFN + Terraform', tone: 'indigo' },
        ],
        caseStudy: {
          overview:
            'A secure, globally distributed static website architecture built with private Amazon S3 object storage, Amazon CloudFront CDN, Route 53 Alias DNS, and ACM SSL/TLS certificates, provisioned via both AWS CloudFormation and Terraform.',
          businessProblem:
            'Legacy S3 static website endpoints expose buckets publicly over HTTP only, lacking custom TLS encryption, edge caching, and strict origin access boundaries.',
          datasetDescription:
            'Complete Infrastructure-as-Code templates (infrastructure/cloudformation.yaml & infrastructure/terraform/) plus automated Boto3 and Bash asset-sync and CloudFront invalidation scripts.',
          dataCleaning: [
            'Enabled all four S3 Block Public Access flags so objects can never be accessed directly via S3 URLs.',
            'Enforced Origin Access Control (OAC) with SigV4 request signing and an S3 Bucket Policy scoped strictly to AWS:SourceArn.',
            'Configured CloudFront 301 HTTP-to-HTTPS redirection, Gzip/Brotli compression, and custom 404/403 error routing.',
          ],
          sqlAndEda: {
            description:
              'Automated CLI deployment workflow provisioning the CloudFormation stack and running cache invalidations after asset sync.',
            snippetTitle: 'CloudFormation Deployment & Cache Invalidation',
            code: `aws cloudformation deploy \\
  --template-file infrastructure/cloudformation.yaml \\
  --stack-name static-website-production \\
  --parameter-overrides ProjectName=my-cloud-portfolio Environment=production \\
  --capabilities CAPABILITY_IAM

./scripts/deploy.sh "$BUCKET_NAME" "$DIST_ID"`,
          },
          modeling: {
            title: 'Dual Infrastructure as Code (CloudFormation + Terraform)',
            details: [
              'Full parity between AWS CloudFormation YAML and HashiCorp Terraform HCL definitions.',
              'Automated Python (Boto3) script syncs assets with content-type detection and triggers CloudFront invalidations.',
              'Route 53 A/AAAA Alias records paired with automated ACM TLS certificate validation.',
            ],
          },
          insights: [
            'CloudFront Origin Access Control (OAC) eliminates public S3 bucket exposure while preserving fast edge caching.',
            'Maintaining both CloudFormation and Terraform templates accelerates repeatable multi-environment provisioning.',
          ],
          recommendations: [
            'Attach AWS WAF managed rule sets to CloudFront for rate-limiting and bot mitigation in high-traffic environments.',
            'Enable CloudFront access logs into a dedicated S3 logging bucket with lifecycle archival rules.',
          ],
        },
      },
      {
        id: 'auto-scaling-aws',
        title: 'Auto Scaling Web Application on AWS',
        category: 'High Availability',
        tagline:
          'Fault-tolerant multi-AZ architecture with Application Load Balancer, Auto Scaling Group (Min: 2, Max: 6), IMDSv2, and CloudWatch CPU Target Tracking.',
        datasetBadge: 'Elasticity: Multi-AZ ALB + ASG (Min 2 / Max 6)',
        technologies: ['Amazon EC2', 'ALB', 'Auto Scaling', 'CloudWatch', 'VPC', 'Terraform', 'CloudFormation'],
        screenshot: './images/aws-alb-asg.svg',
        screenshotIsPlaceholder: true,
        githubUrl: 'https://github.com/kowshik-8790/Auto-Scaling-Web-Application-AWS',
        liveUrl: null,
        liveNote: 'Multi-AZ CloudFormation/Terraform Stack + Python Load & Health Scripts',
        keyMetrics: [
          { label: 'Availability', value: 'Multi-AZ ALB', tone: 'sky' },
          { label: 'Scaling Policy', value: '50% CPU Target', tone: 'green' },
          { label: 'Instance Bounds', value: 'Min 2 · Max 6', tone: 'indigo' },
        ],
        caseStudy: {
          overview:
            'A high-availability, self-healing AWS web architecture combining a multi-AZ Application Load Balancer, an Auto Scaling Group (Min 2, Max 6), IMDSv2 metadata telemetry, and Amazon CloudWatch CPU target tracking.',
          businessProblem:
            'Single-instance deployments cannot survive Availability Zone outages or sudden CPU traffic spikes without manual intervention and downtime.',
          datasetDescription:
            'Full VPC, public subnets across 2 AZs, ALB, Target Group (/health 20s interval), Launch Template, ASG, and CloudWatch alarms written in both CloudFormation and Terraform, paired with stress_test.py and health_probe.sh.',
          dataCleaning: [
            'Enforced Security Group chaining: EC2 instances accept HTTP port 80 strictly from the ALB Security Group ID, blocking direct public bypass.',
            'Required IMDSv2 (HttpTokens: required, hop limit 2) on EC2 Launch Templates to mitigate SSRF metadata risks.',
            'Built IMDSv2-aware Flask telemetry displaying each instance ID and Availability Zone to verify round-robin ALB routing.',
          ],
          sqlAndEda: {
            description:
              'Automated multi-AZ stack deployment and load-testing workflow verifying scale-out at >50% ASGAverageCPUUtilization.',
            snippetTitle: 'Multi-AZ Auto Scaling Deployment & Verification',
            code: `aws cloudformation deploy \\
  --template-file infrastructure/cloudformation.yaml \\
  --stack-name production-autoscaling-app \\
  --parameter-overrides ProjectName=asg-webapp InstanceType=t3.micro \\
  --capabilities CAPABILITY_IAM

# Trigger CPU load and monitor multi-AZ target group health
python scripts/stress_test.py && bash scripts/health_probe.sh`,
          },
          modeling: {
            title: 'Elasticity & Fault-Tolerance Design',
            details: [
              'Application Load Balancer distributes HTTP traffic across healthy instances in AZ-A and AZ-B.',
              'Target Tracking Scaling Policy scales instances out when ASGAverageCPUUtilization exceeds 50% and scales in cleanly when load drops.',
              'Target group /health probes automatically replace unhealthy instances with zero manual intervention.',
            ],
          },
          insights: [
            'Security Group chaining completely isolates backend EC2 nodes from direct internet scanning.',
            'Real-time IMDSv2 telemetry on the web dashboard makes round-robin AZ distribution immediately observable.',
          ],
          recommendations: [
            'Place application EC2 instances inside private subnets with NAT Gateway egress for production workloads.',
            'Add predictive scaling or step-scaling warm-up tuning for spiky scheduled traffic events.',
          ],
        },
      },
    ],
    certifications: [
      {
        id: 'aws-tech-essentials-cert',
        title: 'AWS Technical Essentials',
        issuer: 'AWS Training & Certification',
        platform: 'Amazon Web Services',
        completedDate: 'May 2026',
        credentialType: 'AWS Training Certificate',
        verificationUrl: '',
        verificationCode: 'Completed May 2026 • AWS Training & Certification',
        thumbnail: './images/aws-tech-essentials.svg',
        pdfUrl: null,
        thumbnailIsPlaceholder: true,
        skills: ['EC2', 'S3', 'VPC', 'IAM', 'RDS & DynamoDB', 'CloudWatch'],
      },
      {
        id: 'aws-cloud-quest-cert',
        title: 'AWS Cloud Quest: Cloud Practitioner',
        issuer: 'AWS Training & Certification',
        platform: 'Amazon Web Services',
        completedDate: 'May 2026',
        credentialType: 'AWS Hands-On Badge',
        verificationUrl: '',
        verificationCode: 'Completed May 2026 • AWS Cloud Quest',
        thumbnail: './images/aws-cloud-quest.svg',
        pdfUrl: null,
        thumbnailIsPlaceholder: true,
        skills: ['Cloud Architecture', 'Networking', 'Security Groups', 'Load Balancing', 'Serverless'],
      },
    ],
  },
};
