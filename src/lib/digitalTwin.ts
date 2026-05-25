import { profile, skillGroups, experience, projects, certifications, education } from "@/data/profile";

/**
 * Rule-based "digital twin" — answers recruiter questions using profile data.
 * Accepts conversation history to avoid repeating the same answers.
 */

function hasBeenAnswered(history: string, keyword: string): boolean {
  if (!history) return false;
  return history.toLowerCase().includes(keyword.toLowerCase());
}

export function answerAsTwin(rawQuery: string, history?: string): string {
  const q = rawQuery.toLowerCase().trim();
  const h = history || "";

  if (!q) return "Ask me anything about Sparsh — experience, skills, projects, or contact info.";

  // Greeting
  if (/^(hi|hello|hey|yo|sup|what'?s up)\b/.test(q)) {
    if (hasBeenAnswered(h, "digital twin")) {
      return "Hey again! What else would you like to know? I can talk about skills, experience, projects, education, or how to get in touch.";
    }
    return `Hey! I'm Sparsh's digital twin. I can tell you about his experience, skills, projects, certifications, or how to reach him. What interests you?`;
  }

  // Who / about
  if (/(who (is|are)|about|tell me about|introduce|background|summary)/.test(q)) {
    if (hasBeenAnswered(h, "4+ years delivering")) {
      return `Anything specific you'd like to dive deeper into? I can talk about a particular role, project, or technology.`;
    }
    return `${profile.summary}\n\nBased in ${profile.location}, open to data engineering roles in the UK and remote.`;
  }

  // Skills — general
  if (/(skill|tech|stack|tool|language|what (do|does|can) (you|he) (use|know|work))/.test(q) && !/(azure|databricks|spark|python|sql|snowflake|dbt|power bi)/.test(q)) {
    if (hasBeenAnswered(h, "Languages:") || hasBeenAnswered(h, "full toolkit")) {
      return "Want me to go deeper on any specific technology? Like Azure, Databricks, Python, dbt, Snowflake, or Power BI?";
    }
    const lines = skillGroups
      .map((g) => `• ${g.name}: ${g.items.join(", ")}`)
      .join("\n");
    return `Here's the full toolkit:\n${lines}`;
  }

  // Azure specific
  if (/(azure|adf|data factory|synapse|adls|cosmos|key vault|function app)/.test(q)) {
    if (hasBeenAnswered(h, "DP-203 certified")) {
      return "Beyond Azure, Sparsh also works with Snowflake, Databricks, and dbt. Want to hear about those?";
    }
    return "Azure is a core strength. Sparsh has 4+ years on Azure — Synapse Analytics, Data Factory (ADF), ADLS Gen2, Databricks, Cosmos DB, Key Vault, and Function Apps. He's DP-203 certified (Azure Data Engineer Associate). Most of his pipeline work runs on ADF with Databricks for heavy transformations.";
  }

  // Databricks / Spark
  if (/(databricks|spark|pyspark)/.test(q)) {
    if (hasBeenAnswered(h, "Databricks Lakehouse Fundamentals")) {
      return "He's also SnowPro certified and uses Snowflake alongside Databricks. Want to hear about that?";
    }
    return "Sparsh uses Azure Databricks extensively — designing medallion architectures (bronze/silver/gold), running PySpark transformations at scale, and building SCD Type 2 workflows. He holds the Databricks Lakehouse Fundamentals certification.";
  }

  // Snowflake
  if (/(snowflake|snow)/.test(q)) {
    if (hasBeenAnswered(h, "SnowPro Platform certified")) {
      return "Want to know about his other certifications or a specific project?";
    }
    return "Sparsh is SnowPro Platform certified and uses Snowflake as part of his modern data stack alongside dbt for transformation and CI/CD pipelines for deployment.";
  }

  // dbt
  if (/\bdbt\b/.test(q)) {
    if (hasBeenAnswered(h, "dbt models with DevOps")) {
      return "He pairs dbt with Azure DevOps CI/CD for automated testing and deployment. Anything else?";
    }
    return "dbt is central to Sparsh's transformation layer. At Hastings Direct, he builds and maintains dbt models with DevOps CI/CD pipelines, automating data workflows and enforcing best practices across the team.";
  }

  // Python
  if (/(python|pandas|numpy|scripting)/.test(q)) {
    if (hasBeenAnswered(h, "processing time by 60%")) {
      return "He also uses PySpark for distributed processing on Databricks. Want to hear about a specific project?";
    }
    return "Python is Sparsh's primary scripting language — pandas, NumPy, and PySpark for data processing. At Hastings Direct he optimised Python pipeline code to cut processing time by 60% (from 2.5 hours down to 1 hour).";
  }

  // SQL
  if (/(sql|t-sql|stored proc|query|database)/.test(q) && !/(azure sql|cosmos)/.test(q)) {
    if (hasBeenAnswered(h, "HackerRank Advanced SQL")) {
      return "He's worked with SQL Server, PostgreSQL, MySQL, and Azure SQL. Need details on a specific database?";
    }
    return "SQL is foundational — T-SQL, Spark SQL, stored procedures, CTEs, window functions, table partitioning. At Infosys he resolved 90% of SQL Server bottlenecks through root-cause analysis. He's HackerRank Advanced SQL certified.";
  }

  // Power BI
  if (/(power bi|powerbi|dashboard|report|bi|dax)/.test(q)) {
    if (hasBeenAnswered(h, "15+ KPI dashboards")) {
      return "The dashboards cover KPIs like pipeline latency, data quality, and business metrics. What else can I help with?";
    }
    return "Sparsh builds Power BI dashboards with DAX — he's optimised Kimball star schemas to reduce BI query latency by 30% across 15+ KPI dashboards. He connects Power BI to Synapse and Databricks gold layers for real-time insights.";
  }

  // Experience — general
  if (/(experience|work|job|role|company|career|where.*work)/.test(q)) {
    if (hasBeenAnswered(h, "Hastings Direct") && hasBeenAnswered(h, "Assentian") && hasBeenAnswered(h, "Infosys")) {
      return "I've covered all three roles. Want me to go deeper on any specific one, or talk about projects instead?";
    }
    if (hasBeenAnswered(h, "Hastings Direct") && hasBeenAnswered(h, "Assentian")) {
      return "Want to hear about the Infosys/Aon role? That's where Sparsh managed a 1.2 TB data warehouse migration to Azure.";
    }
    return experience
      .map(
        (e) => `• ${e.role} @ ${e.company} (${e.period})\n  ${e.highlights[0]}`
      )
      .join("\n\n");
  }

  // Hastings Direct
  if (/(hastings|current|present|now)/.test(q)) {
    if (hasBeenAnswered(h, "Best Newcomer")) {
      return "He also won the Best Newcomer Award there. Want to hear about his previous role at Assentian?";
    }
    const job = experience[0];
    return `At ${job.company} (${job.period}):\n${job.highlights.map(h => `• ${h}`).join("\n")}\n\nStack: ${job.stack.join(", ")}`;
  }

  // Assentian
  if (/(assentian|medallion|previous)/.test(q)) {
    if (hasBeenAnswered(h, "Medallion Architecture on Databricks")) {
      return "That role focused heavily on Databricks + ADF medallion architecture. Want to hear about the Infosys/Aon role instead?";
    }
    const job = experience[1];
    return `At ${job.company} (${job.period}):\n${job.highlights.map(h => `• ${h}`).join("\n")}\n\nStack: ${job.stack.join(", ")}`;
  }

  // Infosys / Aon
  if (/(infosys|aon|india|first|migration|warehouse)/.test(q)) {
    if (hasBeenAnswered(h, "1.2 TB enterprise data warehouse")) {
      return "That was a 2.5-year engagement managing a 1.2 TB warehouse. Want to compare it with his current work at Hastings Direct?";
    }
    const job = experience[2];
    return `At ${job.company} (${job.period}):\n${job.highlights.map(h => `• ${h}`).join("\n")}\n\nStack: ${job.stack.join(", ")}`;
  }

  // Projects
  if (/(project|portfolio|build|github|repo|show.*work)/.test(q)) {
    if (hasBeenAnswered(h, "Medallion Lakehouse") && hasBeenAnswered(h, "Worksite Monitoring")) {
      return "Want details on a specific project? I can dive deeper into the architecture or tech choices.";
    }
    return projects
      .map((p) => `• ${p.title} — ${p.blurb}\n  Stack: ${p.stack.slice(0, 5).join(", ")}`)
      .join("\n\n");
  }

  // Education
  if (/(education|degree|university|study|school|masters|bachelors)/.test(q)) {
    if (hasBeenAnswered(h, "Queen Mary")) {
      return "His MSc focused on Big Data Science — distributed systems, machine learning, and large-scale data processing. Anything else?";
    }
    return education
      .map((e) => `• ${e.degree}, ${e.school}\n  ${e.period} · Grade: ${e.grade}`)
      .join("\n\n");
  }

  // Certifications
  if (/(cert|certif|qualif|microsoft|dp.?203|snowpro|hacker)/.test(q)) {
    if (hasBeenAnswered(h, "DP-203") && hasBeenAnswered(h, "SnowPro")) {
      return "The DP-203 and SnowPro are the headline ones. Need anything else?";
    }
    return `Certifications:\n${certifications.map((c) => `• ${c}`).join("\n")}`;
  }

  // Contact
  if (/(contact|email|reach|hire|linkedin|github|connect|phone|call)/.test(q)) {
    if (hasBeenAnswered(h, profile.email)) {
      return "Same details — email is the fastest way to reach him. Anything else I can help with?";
    }
    return `Best ways to reach Sparsh:\n• Email: ${profile.email}\n• LinkedIn: ${profile.links.linkedin}\n• GitHub: ${profile.links.github}\n• Location: ${profile.location}`;
  }

  // Available / location
  if (/(available|hire|location|where|relocate|remote|open to)/.test(q)) {
    if (hasBeenAnswered(h, "UK-based or remote")) {
      return "Yes, still open! Email him directly for the fastest response.";
    }
    return `Based in ${profile.location}. Open to data engineering roles — UK-based or remote. Available to start discussions now.`;
  }

  // Salary / compensation
  if (/(salary|pay|compensation|rate|money)/.test(q)) {
    return "Compensation is best discussed directly. Feel free to reach out at " + profile.email;
  }

  // Thanks
  if (/(thank|thanks|cheers|appreciate)/.test(q)) {
    return "You're welcome! Feel free to ask anything else, or reach out to Sparsh directly at " + profile.email;
  }

  // Fallback — varies to avoid repetition
  const fallbacks = [
    "I can help with: experience, skills, projects, education, certifications, or contact info. What would you like to know?",
    "Try asking about a specific technology (Azure, Databricks, dbt), a role, or a project. I'll give you the details.",
    "Not sure I caught that. I know about Sparsh's career, tech stack, projects, and how to reach him. What's on your mind?",
    "I'm best at answering questions about Sparsh's data engineering background. Try: 'What's your Azure experience?' or 'Tell me about your projects.'"
  ];
  // Pick based on history length to avoid same fallback
  const fallbackIdx = h.length % fallbacks.length;
  return fallbacks[fallbackIdx];
}
