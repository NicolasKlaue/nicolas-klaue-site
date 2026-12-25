export const profile = {
  name: "Nicolás Klaue Ligués",
  role: "Data Engineer & Analyst",
  location: "Basel, Switzerland",
  email: "klaue.nico@gmail.com",
  github: "https://github.com/NicolasKlaue",
  linkedin: "https://www.linkedin.com/in/nicol%C3%A1s-daniel-k/",
  resumeFile: "/Nicolas-Klaue-Resume.pdf",
  summary:
    "Data engineer and analyst with a dual honors background in Computer Engineering and Business Analytics/Data Science, and 4+ years delivering data pipelines, warehousing, and BI/process-mining solutions across banking, pharma, and enterprise consulting. Proven ability to turn messy operational data into reliable systems and clear, decision-ready insight.",
  languages: ["German — C2", "English — C2", "Spanish — C2"],
};

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  tools: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "Business Consultant & Analyst, Customer Service",
    company: "Swisscom",
    location: "Olten",
    period: "12.2026 — Present",
    tools: "",
    points: [],
  },
  {
    role: "ERP & Business Process Consultant",
    company: "Kallysoft",
    location: "Basel",
    period: "09.2025 — 2026",
    tools: "SQL, Application Language, C++, Python",
    points: [
      "Designed data-driven ERP implementation and data-migration strategies for pharmaceutical and infrastructure clients, mapping business processes to scalable data models.",
      "Partnered with stakeholders to translate operational data into system and reporting improvements, enhancing efficiency, compliance, and long-term scalability.",
    ],
  },
  {
    role: "Data & Digital Transformation Consultant",
    company: "Cleeven",
    location: "Basel",
    period: "04.2025 — 09.2025",
    tools: "SQL, C++, Python",
    points: [
      "Modernized legacy software and data infrastructure across 15+ pharmaceutical packaging systems, improving system reliability by 30% through structured data validation and process optimization.",
      "Produced Computer System Validation (CSV) documentation aligned with GAMP 5, reducing validation effort by 25% and improving audit readiness.",
    ],
  },
  {
    role: "Process Mining & Data Analytics Consultant",
    company: "Celonis",
    location: "Munich",
    period: "09.2024 — 04.2025",
    tools: "SQL, Python, Celonis Platform",
    points: [
      "Applied process mining and operational data analysis to enterprise-scale datasets to identify optimization opportunities, reducing implementation timelines by 25%.",
      "Ran data validation workshops with cross-functional stakeholders, generating 6 actionable data-driven insights per quarter for product and business decisions.",
    ],
  },
  {
    role: "Machine Learning & Software Engineer",
    company: "AKF Bank",
    location: "Wuppertal",
    period: "05.2021 — 09.2023",
    tools: "SQL, C++, Python, R, JavaScript, C, Java",
    points: [
      "Built and deployed machine learning models on banking datasets to optimize operations, reducing operational costs by 20% and improving forecasting accuracy by 15%.",
      "Automated document classification and data workflows, cutting manual processing time by 60% and lowering error rates by 45%.",
      "Engineered scalable backend and data pipelines to support high-volume data processing and analytics, improving platform reliability and reducing downtime by 10%.",
    ],
  },
];

export type Project = {
  title: string;
  subtitle: string;
  description: string;
  metric: string;
};

export const projects: Project[] = [
  {
    title: "LLM Compute Optimization",
    subtitle: "Computer Engineering Thesis",
    description:
      "Redesigned LLM execution around modular smaller models, cutting compute requirements without sacrificing output quality.",
    metric: "~40% less compute",
  },
  {
    title: "Bio-Inspired KNN Optimization",
    subtitle: "Business Analytics Thesis — 9.8/10, Cum Laude",
    description:
      "Applied boid flight-formation logic to optimize the K-Nearest Neighbors algorithm for large datasets.",
    metric: "80% faster execution",
  },
  {
    title: "Smart Kitchen App",
    subtitle: "Computer Vision",
    description:
      "Developed a fridge-scanning computer vision pipeline to power recipe recommendations.",
    metric: "85% recognition accuracy",
  },
];

export const skillGroups = [
  {
    title: "Data Engineering",
    items: ["SQL & relational/advanced databases", "ETL & data pipelines", "Data warehousing (Snowflake)", "Data lakes"],
  },
  {
    title: "Machine Learning",
    items: ["TensorFlow, PyTorch, Scikit-learn", "Generative AI (LLMs, Transformers)", "Classification & NLP", "Clustering & KNN", "Neural networks (CNN, RNN)"],
  },
  {
    title: "Analytics & BI",
    items: ["Data mining & statistical modeling (Python, MATLAB, R)", "Process mining", "Data visualization & dashboards (Power BI, Tableau)"],
  },
  {
    title: "Platforms & Tools",
    items: ["Python, SQL, C++, R, JavaScript, Java, C", "Git, Jira, Docker, Postman, Jenkins", "Cloud computing (AWS, Google Cloud)", "MS Dynamics 365 Business Central (MB-820 Certified)"],
  },
];

export const education = [
  {
    degree: "B.A. Computer Engineering",
    school: "Universidad Francisco de Vitoria",
    period: "2019 — 2024",
  },
  {
    degree: "B.A. Business Analytics, Data Science Mention (Cum Laude)",
    school: "Universidad Francisco de Vitoria",
    period: "2019 — 2023",
  },
];

export const certifications = [
  {
    name: "Microsoft Certified: Dynamics 365 Business Central Developer Associate (MB-820)",
    year: "2026",
  },
];
