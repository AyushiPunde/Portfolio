import {
  SiPython,
  SiMysql,
  SiPowerbi,
  SiTableau,
  SiMicrosoftexcel,
  SiPandas,
  SiNumpy,
  SiFastapi,
  SiAmazonaws,
  SiDatabricks,
  SiGithub
} from 'react-icons/si'

import resumePdf from './resume_Ayushi.pdf'

const gstMonitorImg = `${process.env.PUBLIC_URL}/covers/gst-monitor.svg`
const marketpulseImg = `${process.env.PUBLIC_URL}/covers/marketpulse-ai.svg`
const epilepsyImg = `${process.env.PUBLIC_URL}/covers/epilepsy-eeg.svg`

export const name = 'Ayushi Punde'
export const email = 'ayushipunde57@gmail.com'
export const phone = '+91-9096942134'
export const location = 'Pune, Maharashtra'
export const linkedin = 'https://www.linkedin.com/in/ayushi-punde-9520a0366'
export const github = 'https://github.com/AyushiPunde'
export const resume = '/resume'
export const pdf = resumePdf

export const projects = [
  {
    slug: 'gst-state-health-monitor',
    track: 'BI & SQL',
    short: [
      'How did India’s state-level GST collections, compliance, and refunds evolve from 2017 to 2026?',
      'On-time filing improved from 52% to 82% while annual GST growth slowed from 26.9% to 6.4% and refunds grew 23.5% vs 6.3% for collections.',
      'Reconciled state totals to all-India figures within ±0.07 Cr/month across 30 months using a 13-table MySQL star schema and Power BI.'
    ],
    title: 'GST State Health Monitor',
    question: 'Are state GST collections keeping pace with compliance and refunds?',
    type: 'Python, MySQL & Power BI',
    stat: '±0.07 Cr',
    statLabel: 'monthly state-to-India reconciliation accuracy across 30 months',
    tools: ['Python', 'MySQL', 'Excel', 'Power BI (DAX)'],
    data: '8 India Data Portal GST datasets (Jul 2017 to Sep 2026), reconciled across 13 star-schema tables',
    cover: gstMonitorImg,
    size: [1200, 720],
    intro: 'Government tax datasets often arrive fragmented across inconsistent schemas and partial fiscal years. I cleaned and unified 8 India Data Portal GST datasets in Python, modeled a 13-table MySQL star schema, and built an interactive Power BI dashboard to track state-level fiscal health.',
    line: true,
    shots: [[gstMonitorImg, [1200, 720], 'GST State Health Monitor — KPI & Growth Overview']],
    numbers: [
      ['18', 'data quality issues logged & fixed (blank cess, code mapping, partial years)'],
      ['13', 'tables in the MySQL star schema with 10 analytical queries (joins, CTEs, LAG)'],
      ['52% → 82%', 'improvement in on-time GST filing compliance across the period']
    ],
    findings: [
      'Cleaned and combined 8 India Data Portal GST datasets (Jul 2017 to Sep 2026) in Python, systematically logging 18 data quality issues including blank cess values, state code mismatches, and partial fiscal years.',
      'Built a 13-table MySQL star schema and wrote 10 analytical SQL queries using joins, CTEs, and LAG window functions; reconciled state totals to all-India figures for 30 months within ±0.07 crore each month.',
      'Found that overall GST growth slowed from 26.9% (2021-22) to 6.4% (2025-26), while the top 5 states’ share rose from 52.4% to 55.8%.',
      'On-time filing compliance climbed from 52% to 82%, while refunds grew 23.5% compared to 6.3% growth in collections.',
      'Built a Power BI data model with 12 relationships, custom DAX measures, and interactive slicers, KPI cards, growth trends, and top-5 state breakdowns.'
    ],
    charts: [
      {
        title: 'Key GST Health Shifts (2021-22 vs 2025-26)',
        unit: '%',
        digits: 1,
        note: 'Compliance improved sharply even as headline collection growth normalized and refund outflows accelerated.',
        rows: [
          ['On-time filing (latest)', 82.0],
          ['Top 5 states share (2025-26)', 55.8],
          ['On-time filing (baseline)', 52.0],
          ['GST growth (2021-22)', 26.9],
          ['Refunds growth', 23.5],
          ['GST growth (2025-26)', 6.4],
          ['Collections growth', 6.3]
        ]
      }
    ],
    recommendations: [
      'Monitor refund-to-collection ratios by state: refunds growing at 23.5% vs 6.3% collections requires state-level audit triggers.',
      'Track concentration risk as the top 5 states now contribute 55.8% of GST collections.',
      'Keep automated reconciliation checks (±0.07 Cr tolerance) in the ETL pipeline before publishing executive Power BI reports.'
    ],
    limits: [
      'Source datasets contained 18 structural anomalies (blank cess fields, state code mapping shifts, and partial-year records) that required explicit rule-based cleaning.',
      'State-level granularity reflects reported portal aggregates rather than taxpayer-level microdata.'
    ],
    links: [['GitHub Profile', github]]
  },
  {
    slug: 'marketpulse-ai',
    track: 'AI & ML',
    short: [
      'How can retail investors get real-time, privacy-first financial sentiment without LLM hallucinations?',
      'Built an agentic RAG pipeline (ChromaDB + Llama 3.2 via Ollama) with FinBERT sentiment scoring across 500+ financial news articles.',
      'Self-healing context refresh updates stale vector embeddings with live stock data and triggers personalized watchlist email alerts.'
    ],
    title: 'MarketPulse-AI',
    question: 'Can local LLMs and FinBERT deliver hallucination-resistant market intelligence?',
    type: 'FastAPI, Agentic RAG & FinBERT',
    stat: '500+',
    statLabel: 'financial news articles analyzed with FinBERT for bullish/bearish sentiment',
    tools: ['Python', 'Llama 3.2 (Ollama)', 'RAG', 'FinBERT', 'ChromaDB', 'FastAPI', 'BeautifulSoup', 'APScheduler'],
    data: '500+ scraped financial news articles + live market & stock watchlist feeds',
    cover: marketpulseImg,
    size: [1200, 720],
    intro: 'Financial news moves fast, and generic chatbots often hallucinate on stale context. I built MarketPulse-AI: a privacy-first financial intelligence platform powered by FastAPI, local Llama 3.2 (via Ollama), ChromaDB, FinBERT sentiment analysis, and automated watchlist alerting.',
    shots: [[marketpulseImg, [1200, 720], 'MarketPulse-AI — Agentic RAG & FinBERT Architecture']],
    numbers: [
      ['500+', 'financial news articles scored for real-time bullish/bearish sentiment'],
      ['100%', 'privacy-first offline article summarization using local Llama 3.2 via Ollama'],
      ['24/7', 'concurrent web scraping and scheduled watchlist alerting via APScheduler']
    ],
    findings: [
      'Developed a real-time financial intelligence platform with a FastAPI backend to ingest, process, and analyze financial news and live market data.',
      'Built an agentic Retrieval-Augmented Generation (RAG) pipeline using ChromaDB and Llama 3.2, incorporating a self-healing mechanism that refreshes stale context with live stock data to reduce AI hallucinations.',
      'Implemented a privacy-first AI pipeline by running local LLMs via Ollama for offline article summarization, and integrated FinBERT for real-time bullish/bearish sentiment analysis.',
      'Designed a scalable automation and alerting system using concurrent web scrapers (BeautifulSoup) and APScheduler to monitor user stock watchlists and trigger personalized, sentiment-aware email notifications.'
    ],
    recommendations: [
      'Pair domain-specific encoders (FinBERT) for structured sentiment scoring with generative LLMs (Llama 3.2) for concise summarization.',
      'Always validate vector-store freshness against live market timestamps to prevent stale-context hallucinations in financial RAG.'
    ],
    limits: [
      'Local LLM inference speed depends on host hardware when summarizing large batches of articles concurrently.',
      'Web scraper selectors require periodic maintenance when upstream financial news layouts change.'
    ],
    links: [['GitHub Profile', github]]
  }
]

export const otherProjects = [
  {
    title: 'Epilepsy Detection System',
    description: 'EEG signal preprocessing, artifact removal, feature extraction, and cross-validated SVM classification for healthcare.',
    tools: 'Python, Machine Learning, SVM',
    slug: 'epilepsy-detection-system',
    image: epilepsyImg,
    size: [1200, 720],
    github
  }
]

export const moreProjects = [
  {
    slug: 'epilepsy-detection-system',
    track: 'AI & ML',
    short: [
      'Can machine learning reliably separate normal brain activity from epileptic seizure patterns in raw EEG signals?',
      'Applied normalization, artifact removal, and feature extraction to train a cross-validated SVM classifier.',
      'Delivered a user-friendly interface to make EEG classification accessible for data-driven healthcare workflows.'
    ],
    title: 'Epilepsy Detection System',
    question: 'How accurately can an SVM pipeline detect epileptic activity from EEG signals?',
    type: 'Python & Machine Learning (SVM)',
    stat: 'SVM',
    statLabel: 'cross-validated classifier distinguishing normal vs. seizure EEG patterns',
    tools: ['Python', 'Machine Learning', 'SVM', 'Feature Engineering'],
    data: 'EEG brain-signal time-series dataset (normal and epileptic seizure recordings)',
    cover: epilepsyImg,
    size: [1200, 720],
    intro: 'Raw EEG recordings are noisy and difficult to inspect manually at scale. I built a Python-based ML pipeline that cleans EEG signals, extracts discriminative features, and classifies normal versus seizure activity using a tuned Support Vector Machine (SVM).',
    shots: [[epilepsyImg, [1200, 720], 'Epilepsy Detection System — EEG Preprocessing & SVM Pipeline']],
    numbers: [
      ['3-Stage', 'pipeline: artifact removal, normalization, and feature extraction'],
      ['CV-Tuned', 'SVM classifier validated with cross-validation to prevent overfitting'],
      ['UI', 'user-friendly interface built to support data-driven healthcare applications']
    ],
    findings: [
      'Developed a Python-based system that analyzes EEG signal data to detect epileptic activity.',
      'Applied data preprocessing and classification techniques—including normalization, artifact removal, and feature extraction—to differentiate normal and seizure patterns.',
      'Trained and tuned an SVM classifier using cross-validation, and focused on building a user-friendly interface to support data-driven healthcare applications.'
    ],
    recommendations: [
      'Artifact removal and signal normalization before feature extraction are critical for consistent SVM decision boundaries.',
      'Use cross-validation across patient/recording splits to ensure generalization on unseen EEG segments.'
    ],
    limits: [
      'Intended as a clinical decision-support prototype; real-world deployment requires multi-center clinical validation.'
    ],
    links: [['GitHub Profile', github]]
  }
]

export const stats = [
  ['13', '', 'table MySQL star schema for GST reconciliation'],
  ['±0.07', 'Cr', 'monthly state-to-India GST reconciliation'],
  ['500', '+', 'financial news articles scored with FinBERT'],
  ['5', '', 'AWS, Databricks & Excel certifications']
]

export const experience = [
  {
    role: 'Post Graduate Diploma in Big Data Analytics (PG-DBDA)',
    score: 'Grade: B',
    org: 'Centre for Development of Advanced Computing (C-DAC), Navi Mumbai',
    dates: 'Aug 2025 – Feb 2026',
    mark: 'C-DAC',
    short: 'C-DAC PG-DBDA',
    span: ['2025-08', '2026-02'],
    bullets: [
      'Intensive postgraduate training in Big Data Analytics, Python, SQL, ETL pipelines, cloud platforms, and applied machine learning.',
      'Built MarketPulse-AI and advanced analytics workflows combining structured querying with modern AI pipelines.'
    ]
  },
  {
    role: 'B.Tech in Computer Science Engineering',
    score: 'CGPA: 6.94/10',
    org: 'Nutan College of Engineering and Research, Pune',
    dates: '2021 – 2025',
    mark: 'B.Tech',
    short: 'B.Tech CSE',
    span: ['2021-08', '2025-05'],
    bullets: [
      'Built foundational computer science skills in databases, algorithms, Python, and machine learning.',
      'Developed the Epilepsy Detection System (EEG signal classification with SVM) and volunteered at college cultural events and blood donation camps.'
    ]
  },
  {
    role: '12th Science',
    score: '78%',
    org: 'Horizon English Medium School and Jr. College, Pune',
    dates: '2021',
    mark: '12th',
    short: '12th Science',
    span: ['2020-06', '2021-05'],
    bullets: []
  },
  {
    role: '10th Grade',
    score: '66%',
    org: 'Priyadarshani High School, Pune',
    dates: '2019',
    mark: '10th',
    short: '10th Grade',
    span: ['2019-01', '2019-05'],
    bullets: []
  }
]

export const featuredCert = {
  title: 'AWS Academy Graduate – Data Engineering',
  issuer: 'AWS Academy',
  year: 'Cloud & Data',
  description: 'Hands-on training in designing data pipelines, cloud storage (S3), compute (EC2), and scalable analytics architectures on AWS.',
  link: linkedin
}

export const certs = [
  { title: 'AWS Academy Graduate – Cloud Foundations', issuer: 'AWS Academy' },
  { title: 'AWS Academy – Generative AI Foundations', issuer: 'AWS Academy' },
  { title: 'Databricks Fundamentals Accreditation', issuer: 'Databricks' },
  { title: 'Excel Basics for Data Analysis', issuer: 'Coursera' }
]

export const cv = {
  summary:
    'Aspiring Data Analyst with a Post Graduate Diploma in Big Data Analytics (C-DAC) and hands-on experience in Python, SQL, Excel, and Power BI. Skilled in data cleaning, exploratory data analysis, dashboard development, and applied AI—including reconciling 8 India Data Portal GST datasets in a 13-table MySQL star schema and analyzing 500+ financial news articles using FinBERT. Seeking an entry-level Data Analyst role to turn raw data into clear, actionable insights.',
  skills: [
    ['Programming & Query', 'Python, SQL (Joins, CTEs, Window Functions, LAG)'],
    ['Data Analysis & BI', 'Excel, Reporting, Data Cleaning, Data Validation, EDA, Power BI, DAX, Tableau, Matplotlib, Seaborn'],
    ['Data Engineering & Databases', 'MySQL, ETL, Data Pipelines, Web Scraping, REST API Development'],
    ['Libraries & Frameworks', 'Pandas, NumPy, FastAPI, BeautifulSoup, APScheduler'],
    ['Cloud & Big Data', 'AWS (S3, EC2), Databricks'],
    ['Machine Learning & AI', 'Feature Engineering, Model Evaluation, SVM, FinBERT, RAG, ChromaDB']
  ],
  projects: [
    {
      name: 'GST State Health Monitor',
      tech: 'Python, MySQL, Excel, Power BI (DAX) • Nov 2026',
      slug: 'gst-state-health-monitor',
      bullets: [
        'Cleaned and combined 8 India Data Portal GST datasets (Jul 2017 to Sep 2026) in Python, logging 18 data quality issues (blank cess, code mapping, partial years).',
        'Built a MySQL star schema (13 tables) with 10 analytical queries (joins, CTEs, LAG); reconciled state totals to all-India figures for 30 months within ±0.07 crore each month.',
        'Found GST growth slowed from 26.9% (2021-22) to 6.4% (2025-26), top 5 states’ share rose from 52.4% to 55.8%, on-time filing improved from 52% to 82%, and refunds grew 23.5% vs 6.3% collections.',
        'Built a Power BI model (12 relationships) with DAX measures and an interactive dashboard (slicers, KPI cards, growth trend, top-5 states).'
      ]
    },
    {
      name: 'MarketPulse-AI',
      tech: 'Python, Llama 3.2 (Ollama), RAG, FinBERT, ChromaDB, FastAPI • Feb 2026',
      slug: 'marketpulse-ai',
      bullets: [
        'Developed a real-time financial intelligence platform with a FastAPI backend to ingest, process, and analyze 500+ financial news articles and live market data.',
        'Built an agentic RAG pipeline using ChromaDB and Llama 3.2 with a self-healing mechanism that refreshes stale context with live stock data to reduce AI hallucinations.',
        'Implemented a privacy-first AI pipeline running local LLMs via Ollama for offline summarization, integrated with FinBERT for real-time bullish/bearish sentiment analysis.',
        'Designed concurrent web scrapers (BeautifulSoup) and APScheduler jobs to monitor stock watchlists and trigger personalized, sentiment-aware email alerts.'
      ]
    }
  ],
  education: [
    { degree: 'Post Graduate Diploma in Big Data Analytics (PG-DBDA) — Grade: B', org: 'Centre for Development of Advanced Computing (C-DAC), Navi Mumbai', dates: 'Aug 2025 – Feb 2026' },
    { degree: 'B.Tech in Computer Science Engineering — CGPA: 6.94/10', org: 'Nutan College of Engineering and Research, Pune', dates: '2021 – 2025' },
    { degree: '12th Science — 78%', org: 'Horizon English Medium School and Jr. College, Pune', dates: '2021' },
    { degree: '10th Grade — 66%', org: 'Priyadarshani High School, Pune', dates: '2019' }
  ],
  certifications: [
    ['AWS Academy Graduate – Data Engineering', 'AWS Academy'],
    ['AWS Academy Graduate – Cloud Foundations', 'AWS Academy'],
    ['AWS Academy – Generative AI Foundations', 'AWS Academy'],
    ['Databricks Fundamentals Accreditation', 'Databricks'],
    ['Excel Basics for Data Analysis', 'Coursera']
  ],
  extracurricular: 'Volunteered at college cultural events and blood donation camps.',
  languages: ['English', 'Hindi', 'Marathi']
}

export const tools = [
  { name: 'Python', Icon: SiPython, used: ['GST State Health Monitor', 'MarketPulse-AI', 'Epilepsy Detection'] },
  { name: 'SQL / MySQL', Icon: SiMysql, used: ['GST State Health Monitor'] },
  { name: 'Power BI', Icon: SiPowerbi, used: ['GST State Health Monitor'] },
  { name: 'DAX', mark: 'DAX', used: ['GST State Health Monitor'] },
  { name: 'Excel', Icon: SiMicrosoftexcel, used: ['GST State Health Monitor'] },
  { name: 'Tableau', Icon: SiTableau, used: ['Data Visualization & Dashboards'] },
  { name: 'Pandas', Icon: SiPandas, used: ['GST State Health Monitor', 'Epilepsy Detection'] },
  { name: 'NumPy', Icon: SiNumpy, used: ['Epilepsy Detection', 'Data Cleaning'] },
  { name: 'FastAPI', Icon: SiFastapi, used: ['MarketPulse-AI'] },
  { name: 'AWS (S3, EC2)', Icon: SiAmazonaws, used: ['Cloud & Data Engineering'] },
  { name: 'Databricks', Icon: SiDatabricks, used: ['Big Data Analytics'] },
  { name: 'FinBERT & RAG', mark: 'RAG', used: ['MarketPulse-AI'] },
  { name: 'ChromaDB', mark: 'Vec', used: ['MarketPulse-AI'] },
  { name: 'SVM / ML', mark: 'SVM', used: ['Epilepsy Detection'] },
  { name: 'Git & GitHub', Icon: SiGithub, used: ['Every project'] }
]

export const alsoKnow = [
  'Data Cleaning',
  'Data Validation',
  'EDA',
  'ETL & Data Pipelines',
  'Web Scraping (BeautifulSoup)',
  'REST API Development',
  'APScheduler',
  'Llama 3.2 (Ollama)',
  'Matplotlib',
  'Seaborn',
  'Feature Engineering',
  'Model Evaluation',
  'KPI Reporting'
]
