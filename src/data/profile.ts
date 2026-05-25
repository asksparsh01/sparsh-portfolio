// Profile data — sourced from CV. Edit here to update the entire site.

export const profile = {
  name: "Sparsh",
  shortName: "Sparsh",
  title: "Data Engineer",
  location: "London, UK",
  email: "sparshuk12@gmail.com",
  phone: "+44 7918342812",
  links: {
    linkedin: "https://linkedin.com/in/sparsh09",
    github: "https://github.com/sparsh009",
    resume: "/resume.pdf",
    calendly: process.env.NEXT_PUBLIC_CALENDLY_URL || ""
  },
  tagline:
    "Microsoft Certified Data Engineer building scalable Azure-native data platforms.",
  summary:
    "4+ years delivering production data platforms across Databricks, Snowflake, ADF, and Azure SQL. I turn complex data challenges into simple, high-impact outcomes — from medallion lakehouses and SCD Type 2 pipelines to dbt-driven transformations.",
  intro:
    "Hi, I'm Sparsh. I'm a Data Engineer passionate about building scalable data systems and intelligent platforms. Welcome to my digital universe."
};

export type SkillCategory = {
  name: string;
  color: string;
  items: string[];
};

export const skillGroups: SkillCategory[] = [
  {
    name: "Languages",
    color: "#7c5cff",
    items: ["Python", "SQL", "PySpark", "Spark SQL", "T-SQL", "DAX", "Power BI"]
  },
  {
    name: "Cloud & Platforms",
    color: "#22d3ee",
    items: [
      "Azure Synapse",
      "Azure Data Factory",
      "Azure Databricks",
      "ADLS Gen2",
      "Key Vault",
      "Function Apps",
      "AWS"
    ]
  },
  {
    name: "Data Engineering",
    color: "#a3ff5c",
    items: [
      "Medallion Architecture",
      "Data Vault 2.0",
      "Kimball Star Schema",
      "ETL / ELT",
      "DBT",
      "SCD Type 2",
      "CDC Pipelines"
    ]
  },
  {
    name: "Databases",
    color: "#ff4fd8",
    items: [
      "Azure SQL",
      "Cosmos DB",
      "PostgreSQL",
      "MySQL",
      "Oracle RDBMS",
      "DynamoDB",
      "RDS"
    ]
  },
  {
    name: "AI / ML",
    color: "#fbbf24",
    items: ["MLflow", "YOLOv9", "CNN-LSTM", "Computer Vision", "pandas", "NumPy"]
  },
  {
    name: "DevOps & BI",
    color: "#60a5fa",
    items: ["CI/CD", "Git", "Power BI", "PowerApps", "SSIS", "SSRS"]
  }
];

export type Experience = {
  company: string;
  role: string;
  location: string;
  period: string;
  start: string;
  end: string;
  highlights: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "Hastings Direct",
    role: "Junior Data Engineer",
    location: "London, UK",
    period: "Jun 2025 — Present",
    start: "2025-06",
    end: "Present",
    highlights: [
      "Designed ETL pipelines integrating multi-product insurance data (bike, van, car, home), extending 50+ tables for unified cross-asset analytics across 3M+ active policies.",
      "Built and maintained ADF pipelines, dbt models, and DevOps CI/CD pipelines to automate workflows and enforce infra best practices.",
      "Engineered 10+ SQL stored procedures and optimised 5,000+ rating factors — removed 100+ redundant datapoints, cutting storage cost by 20% and improving query performance by 15%.",
      "Optimised Python pipelines to meet SLA, reducing processing time by 60% (2.5h → 1h).",
      "Awarded Best Newcomer for outstanding contribution within the data engineering team."
    ],
    stack: ["ADF", "dbt", "Python", "SQL", "Azure DevOps"]
  },
  {
    company: "Assentian Limited",
    role: "Data & AI Engineer",
    location: "London, UK",
    period: "May 2024 — Apr 2025",
    start: "2024-05",
    end: "2025-04",
    highlights: [
      "Automated ingestion from Azure SQL, REST APIs, and flat files into ADLS Gen2 via ADF — cut manual mapping/validation by 40% and enabled real-time financial dashboards.",
      "Designed a Medallion Architecture on Databricks + ADF unifying 7+ sources, improving pipeline efficiency by 35% via agile iterations.",
      "Engineered a Common Data Model, SCD Type 2 workflows, and DQ rules — slashed report errors by 99% and accelerated CDC pipelines by 25%.",
      "Optimised Kimball star schemas, reducing BI query latency by 30% across 15+ KPI Power BI dashboards."
    ],
    stack: ["Databricks", "ADF", "PySpark", "Power BI", "Azure SQL"]
  },
  {
    company: "Infosys Limited",
    role: "Data Engineer (Client: Aon Netherlands Insurance)",
    location: "India",
    period: "Nov 2020 — Aug 2023",
    start: "2020-11",
    end: "2023-08",
    highlights: [
      "Managed a 1.2 TB enterprise data warehouse on SQL Server and migrated it to Azure — reduced compute cost by 25% with scalable compute & storage strategies.",
      "Modernised 15+ ETL pipelines by replatforming SSIS to ADF, reducing latency by 20% via serverless trigger-based execution.",
      "Designed 50+ scalable models using Data Vault 2.0 (hubs/links/satellites) and Kimball star schemas — cut query time by 25% across 10+ executive dashboards.",
      "Resolved 90% of SQL Server bottlenecks via root-cause analysis, ensuring 99.9% accuracy in premium calculations across 2M+ policies."
    ],
    stack: ["SQL Server", "SSIS", "ADF", "Data Vault 2.0", "T-SQL"]
  }
];

export type Project = {
  title: string;
  blurb: string;
  description: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  repo?: string;
  accent: string;
};

export const projects: Project[] = [
  {
    title: "Automated Bronze → Gold Lakehouse",
    blurb: "Medallion architecture in Azure for real-time BI.",
    description:
      "End-to-end medallion pipeline orchestrated in Azure Data Factory, refining raw data through bronze, silver, and gold layers. Lookups and Get Metadata activities drive metadata-driven ingestion, with Power BI delivering real-time insights on top of Synapse.",
    stack: ["ADF", "Synapse", "Databricks", "PySpark", "Power BI", "SQL", "Python"],
    metrics: [
      { label: "Layers", value: "3" },
      { label: "Sources unified", value: "7+" },
      { label: "BI latency", value: "-30%" }
    ],
    repo: "https://github.com/sparsh009",
    accent: "#7c5cff"
  },
  {
    title: "AI-Driven Worksite Monitoring",
    blurb: "YOLOv9 + CNN-LSTM for activity recognition.",
    description:
      "Computer-vision system detecting worksite activities in real time. YOLOv9 handles object detection while a CNN-LSTM classifies activity sequences — enabling safety compliance monitoring at 96% accuracy.",
    stack: ["YOLOv9", "CNN-LSTM", "PyTorch", "OpenCV", "Python"],
    metrics: [
      { label: "Accuracy", value: "96%" },
      { label: "Latency", value: "Real-time" },
      { label: "Use case", value: "Safety" }
    ],
    repo: "https://github.com/sparsh009",
    accent: "#22d3ee"
  },
  {
    title: "Multi-Product Insurance Analytics",
    blurb: "Cross-asset analytics across 3M+ policies.",
    description:
      "Unified bike, van, car and home insurance data into a cross-asset analytics layer. Built ADF + dbt pipelines, extended 50+ tables, and automated CI/CD via Azure DevOps to support agile delivery for the analytics team.",
    stack: ["ADF", "dbt", "Azure DevOps", "SQL", "Python"],
    metrics: [
      { label: "Policies", value: "3M+" },
      { label: "Tables extended", value: "50+" },
      { label: "Pipeline speed", value: "+60%" }
    ],
    accent: "#a3ff5c"
  }
];

export const certifications = [
  "Microsoft Azure Data Engineer Associate (DP-203)",
  "Databricks Lakehouse Fundamentals",
  "SnowPro Platform Certification",
  "HackerRank Advanced SQL Certification"
];

export const education = [
  {
    school: "Queen Mary University of London",
    degree: "M.S., Big Data Science",
    period: "Sept 2023 — Sept 2024",
    grade: "83%"
  },
  {
    school: "Bharati Vidyapeeth University, Pune",
    degree: "B.S., Computer Engineering",
    period: "Aug 2016 — Oct 2020",
    grade: "85%"
  }
];

export const stats = [
  { label: "Years experience", value: "4+" },
  { label: "Pipelines shipped", value: "30+" },
  { label: "Azure certified", value: "DP-203" },
  { label: "Databricks certified", value: "Lakehouse" }
];
