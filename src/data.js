export const profile = {
  name: 'Deepesh Kumar Verma',
  role: 'Data Analyst',
  tagline: 'Product analytics, BI dashboards, and data-driven campaign strategy.',
  location: 'Varanasi / West Bengal, India',
  email: 'mr.dsadh001@gmail.com',
  phone: '+91 7727087989',
  linkedin: 'linkedin.com/in/deepesh-verma',
  github: 'github.com/deepsadh1',
}

export const stats = [
  { label: 'Processing time cut', value: '70%', accent: 'cyan' },
  { label: 'Citizens reached', value: '10M+', accent: 'violet' },
  { label: 'Task participation lift', value: '3.8x', accent: 'green' },
  { label: 'Stakeholder network', value: '90K+', accent: 'cyan' },
]

export const skills = {
  languages: ['Python', 'SQL (Advanced)', 'Selenium'],
  platforms: ['Power BI', 'Tableau', 'Advanced Excel'],
  libraries: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
  method: ['Statistical Analysis', 'Root Cause Analysis', 'A/B Testing', 'Product Thinking'],
}

export const projects = [
  {
    id: 'aitc-app',
    size: 'lg',
    title: 'AITC Public Platform Revamp',
    org: 'I-PAC',
    period: 'Nov 2025 — Present',
    tagline: 'Shipping 20+ features to a 10M+ user civic app with phased rollout.',
    stack: ['Product Analytics', 'A/B Testing', 'Funnel Tracking', 'Python'],
    kpis: [
      { label: 'Users reached', value: '10M+' },
      { label: 'Features shipped', value: '20+' },
      { label: 'Engagement lift', value: '3.8x' },
    ],
    architecture:
      'Instrumented DAU and engagement funnels across the citizen app, ran phased rollouts with A/B cohorts, and fed usability-test findings back into the feature backlog every sprint.',
    pipeline: ['Event tracking', 'Cohort split', 'Rollout', 'Usability read-out'],
    color: 'cyan',
  },
  {
    id: 'sentiment-dashboard',
    size: 'lg',
    title: 'Political Sentiment Analysis Dashboard',
    org: 'Independent Project',
    period: '2025',
    tagline: 'RAG pipeline over 12,000+ scraped articles with a fine-tuned bilingual classifier.',
    stack: ['Python', 'FAISS', 'LangChain', 'Llama-3-8B', 'Selenium', 'PostgreSQL'],
    kpis: [
      { label: 'Articles indexed', value: '12,000+' },
      { label: 'Classifier F1', value: '81%' },
      { label: 'Query latency', value: '1.8s' },
    ],
    architecture:
      'A Selenium scraper collects news and tweets across six North Bengal constituencies into PostgreSQL. FAISS vector search plus Llama-3-8B power natural-language querying, while a sentiment classifier fine-tuned on 2,400 labelled Bengali-Hindi samples scores public mood and issue trends, delivered daily to a shared sheet for eight analysts.',
    pipeline: ['Scrape', 'Structure & store', 'Vector index', 'RAG query', 'Daily digest'],
    color: 'violet',
  },
  {
    id: 'electoral-roll',
    size: 'md',
    title: 'Electoral Roll Verification Campaign',
    org: 'I-PAC',
    period: '2025',
    tagline: 'A first-of-its-kind verification network spanning 90,000+ stakeholders.',
    stack: ['Field Ops Data', 'Python', 'Selenium'],
    kpis: [
      { label: 'Stakeholder network', value: '90K+' },
      { label: 'Coverage', value: 'State-wide' },
    ],
    architecture:
      'Orchestrated a verification campaign across a 90K+ stakeholder network, automating candidate data acquisition from the Election Commission portal to feed targeted, historically-informed campaign strategy.',
    pipeline: ['Scrape EC portal', 'Verify & flag', 'Route to field', 'Strategy sync'],
    color: 'green',
  },
  {
    id: 'excel-migration',
    size: 'md',
    title: 'Excel-to-Web Workflow Platform',
    org: 'I-PAC',
    period: '2025',
    tagline: 'Replaced spreadsheet workflows with a web platform for 200+ users.',
    stack: ['Python', 'Process Design'],
    kpis: [
      { label: 'Processing time', value: '-70%' },
      { label: 'Active users', value: '200+' },
    ],
    architecture:
      'Rebuilt a spreadsheet-driven operations workflow as a web platform, cutting processing time by 70% for a 200-person team by removing manual reconciliation steps.',
    pipeline: ['Audit workflow', 'Rebuild in web app', 'Migrate users', 'Monitor time-saved'],
    color: 'cyan',
  },
  {
    id: 'competitor-tableau',
    size: 'sm',
    title: 'Competitor & Market Dashboards',
    org: 'My Analytics School',
    period: '2023',
    tagline: 'Tableau dashboards driving weekly business review discussions.',
    stack: ['Tableau', 'Pandas'],
    kpis: [{ label: 'Cadence', value: 'Weekly' }],
    architecture:
      'Cleaned raw multi-source datasets in Pandas — handling missing values, duplicates, and format drift — then built Tableau dashboards tracking competitor trends and market segments for internal review.',
    pipeline: ['Clean data', 'Model segments', 'Publish dashboard'],
    color: 'green',
  },
]

export const experience = [
  {
    id: 'ipac',
    role: 'Associate, Data Analytics',
    org: 'I-PAC (Indian Political Action Committee)',
    period: 'Nov 2025 — Present',
    location: 'West Bengal, India',
    bullets: [
      'Reduced processing time by 70% by building a web platform replacing Excel workflows for 200+ users.',
      'Revamped the AITC public app for 10M+ citizens, shipping 20+ features with phased rollout and A/B testing.',
      'Drove a 3.8x increase in task participation by tracking DAU and engagement funnels via usability testing.',
      'Orchestrated an electoral roll verification campaign, building a first-of-its-kind 90K+ stakeholder network.',
      'Automated candidate data acquisition by scraping the Election Commission portal via Python and Selenium.',
    ],
    tags: ['Product Management', 'Data Analysis', 'Python', 'Selenium'],
    status: 'live',
  },
  {
    id: 'geeks',
    role: 'SDE Instructor, Data Science',
    org: 'Geeks of Gurukul',
    period: 'Jul 2025 — Oct 2025',
    location: 'Bhopal (On-site at BIRT)',
    bullets: [
      'Taught Python and SQL in live offline sessions covering fundamentals, query optimization, and data manipulation.',
      'Guided students building dashboards, mini ML models, and SQL analytics tasks bridging academia and industry.',
    ],
    tags: ['Python', 'SQL', 'Teaching'],
    status: 'complete',
  },
  {
    id: 'mas',
    role: 'Data Analyst Intern',
    org: 'My Analytics School',
    period: '2023',
    location: 'Remote',
    bullets: [
      'Collected and cleaned raw datasets using Pandas — handled missing values, duplicates, and format drift.',
      'Built Tableau dashboards visualizing competitor trends and market segments for weekly business reviews.',
      'Analysed question-level response data to assess difficulty patterns, summarized in reports to the content team.',
    ],
    tags: ['Python', 'Tableau', 'Data Cleaning'],
    status: 'complete',
  },
  {
    id: 'education',
    role: 'Integrated Dual Degree, Mining Engineering',
    org: 'Indian Institute of Technology (BHU), Varanasi',
    period: '2020 — 2025',
    location: 'Varanasi, India',
    bullets: [
      'B.Tech + M.Tech, CGPA 7.49.',
      'Events Secretary, Hostel & Affairs Committee — ran hostel festivals for 300+ students end to end.',
      '1st Place, "Bull on the Floor" algo-trading contest (Technex\'21) — 20%+ ROI against 100+ participants.',
    ],
    tags: ['B.Tech + M.Tech'],
    status: 'complete',
  },
]
