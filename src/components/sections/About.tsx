"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import GitJourney from "@/components/sections/GitJourney";
import SectionHeader from "@/components/ui/SectionHeader";
import { profile, stats, certifications, education } from "@/data/profile";
import { Award, GraduationCap, MapPin, Mail, Building2, Plane, BookOpen, Briefcase, Sparkles } from "lucide-react";

type Chapter = {
  id: string;
  year: string;
  title: string;
  company: string;
  icon: typeof Building2;
  accent: string;
  short: string;
  full: string;
};

const chapters: Chapter[] = [
  {
    id: "hastings",
    year: "2025 — Now",
    title: "Chapter 04 · Scaling at Speed",
    company: "Hastings Direct, London",
    icon: Sparkles,
    accent: "#a3ff5c",
    short:
      "Turning pricing-factor data into curated datasets and cutting onboarding time from four days to one.",
    full:
      "Today, at Hastings Direct, I work on the Underwriting Data Engineering team. I build pipelines to ingest, transform, and load pricing-factor data into the curated layer, making it ready to support pricing decisions. My biggest win has been automating repetitive manual tasks to reduce pricing-factor onboarding time from four days to one — a 75% reduction. I was also awarded Best Newcomer for my contribution to the team."
  },
  {
    id: "assentian",
    year: "2024 — 2025",
    title: "Chapter 03 · Architect on the Lakehouse",
    company: "Assentian Limited, London",
    icon: Briefcase,
    accent: "#22d3ee",
    short:
      "Designing data architectures for clients with Databricks, ADF, and Power BI.",
    full:
      "At Assentian I worked directly with clients — listening to their challenges and translating them into solutions that just worked. I designed Medallion Architectures on Databricks + ADF, built a Common Data Model with SCD Type 2 workflows, and optimised Kimball star schemas that powered 15+ KPI dashboards. Slashed report errors by 99% and accelerated CDC pipelines by 25%."
  },
  {
    id: "qmul",
    year: "2023 — 2024",
    title: "Chapter 02 · A New Chapter in London",
    company: "Queen Mary University of London",
    icon: BookOpen,
    accent: "#7c5cff",
    short:
      "MSc Big Data Science · Teaching Assistant for SQL, big data & cloud.",
    full:
      "I moved to London to pursue an MSc in Big Data Science at Queen Mary, graduating with 83%. Alongside studies I served as a Teaching Assistant — mentoring students in SQL, distributed data processing, and cloud technologies. I love that part: simplifying complex technical concepts so anyone can follow along, regardless of background."
  },
  {
    id: "infosys",
    year: "2020 — 2023",
    title: "Chapter 01 · Where the Story Began",
    company: "Infosys Limited (Client: Aon Netherlands)",
    icon: Building2,
    accent: "#ff4fd8",
    short:
      "ETL with Azure Data Factory & SSIS · 1.2 TB warehouse migration to Synapse.",
    full:
      "My data engineering journey began in 2020 at Infosys. I worked with multiple clients — most notably Aon Netherlands, a global insurer. I collaborated directly with stakeholders to design end-to-end ETL pipelines using Azure Data Factory and SSIS, managed their on-premise SQL Server warehouse, and was part of the team that migrated 1.2 TB of data to Azure Synapse — reducing compute costs by 25% along the way."
  }
];

export default function About() {
  const [view, setView] = useState<"story" | "git">("story");
  const [active, setActive] = useState<string>("hastings");
  const activeChapter = chapters.find((c) => c.id === active) || chapters[0];

  return (
    <section id="about" className="relative px-6 py-32">
      <div className="container mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="01 / Who I am"
          title="A storyteller of data."
          subtitle={profile.summary}
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Journey card — interactive chapters */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="glass gradient-border lg:col-span-2 min-w-0 rounded-3xl p-5 sm:p-8"
          >
            <div className="mb-2 flex items-center gap-2">
              <Plane className="h-4 w-4 text-accent-cyan" />
              <span className="section-eyebrow">My journey</span>
            </div>
            <h3 className="font-display text-2xl font-semibold sm:text-3xl">
              Five years.{" "}
              <span className="text-gradient-aurora">Four chapters.</span>{" "}
              <span className="text-white/60">One mission — make data make sense.</span>
            </h3>

            <div className="mt-6 inline-flex flex-wrap gap-1 rounded-xl border border-white/10 bg-black/20 p-1" role="group" aria-label="Journey view">
              {([
                { id: "story", label: "Story", hint: "Non-technical" },
                { id: "git", label: "Git journey", hint: "Technical" }
              ] as const).map((option) => (
                <button key={option.id} type="button" aria-pressed={view === option.id} aria-controls="journey-view" onClick={() => setView(option.id)} className={`rounded-lg px-4 py-2 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan ${view === option.id ? "bg-white/10 text-white shadow-sm" : "text-white/50 hover:bg-white/5 hover:text-white"}`}>
                  <span className="block text-sm font-medium">{option.label}</span><span className="block font-mono text-[10px] opacity-60">{option.hint}</span>
                </button>
              ))}
            </div>
            <div id="journey-view">
            {view === "git" ? <GitJourney /> : <>
            <p className="mt-4 text-white/70">
              Microsoft Certified Data Engineer specialising in cloud-based ETL
              workflows, scalable data pipelines, and turning data into business
              insight. Here&apos;s how the story unfolded — pick a chapter.
            </p>

            {/* Chapter tabs */}
            <div className="mt-7 flex flex-wrap gap-2">
              {chapters.map((c) => {
                const isActive = c.id === active;
                return (
                  <button
                    key={c.id}
                    onClick={() => setActive(c.id)}
                    className={`group inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                      isActive
                        ? "border-white/30 bg-white/10 text-white"
                        : "border-white/10 bg-white/[0.03] text-white/60 hover:border-white/20 hover:text-white"
                    }`}
                    style={
                      isActive
                        ? {
                            boxShadow: `0 0 24px -4px ${c.accent}55`,
                            borderColor: `${c.accent}66`
                          }
                        : undefined
                    }
                    data-cursor="hover"
                  >
                    <c.icon
                      className="h-3.5 w-3.5"
                      style={{ color: isActive ? c.accent : undefined }}
                    />
                    <span className="font-mono text-[10px]">{c.year}</span>
                    <span className="hidden sm:inline">{c.company.split(",")[0]}</span>
                  </button>
                );
              })}
            </div>

            {/* Active chapter */}
            <motion.div
              key={activeChapter.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-5"
            >
              <div className="mb-3 flex items-center gap-3">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{
                    background: `${activeChapter.accent}22`,
                    boxShadow: `0 0 20px -4px ${activeChapter.accent}55`
                  }}
                >
                  <activeChapter.icon
                    className="h-4 w-4"
                    style={{ color: activeChapter.accent }}
                  />
                </span>
                <div>
                  <div
                    className="font-mono text-[10px] uppercase tracking-wider"
                    style={{ color: activeChapter.accent }}
                  >
                    {activeChapter.title}
                  </div>
                  <div className="text-sm font-medium text-white">
                    {activeChapter.company}
                  </div>
                </div>
              </div>
              <p className="text-sm italic text-white/60">
                &ldquo;{activeChapter.short}&rdquo;
              </p>
              <p className="mt-3 text-sm text-white/80">{activeChapter.full}</p>
            </motion.div>

            </>}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-white/60">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" /> {profile.location}
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 hover:text-white"
                data-cursor="hover"
              >
                <Mail className="h-4 w-4" /> {profile.email}
              </a>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className={`grid grid-cols-2 gap-3 ${view === "git" ? "self-start" : ""}`}
          >
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-5">
                <div className="font-display text-3xl font-bold text-gradient-aurora">
                  {s.value}
                </div>
                <div className="mt-1 text-xs text-white/60">{s.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="glass rounded-3xl p-6 lg:col-span-1"
          >
            <div className="mb-4 flex items-center gap-2 text-accent-cyan">
              <GraduationCap className="h-5 w-5" />
              <span className="section-eyebrow !text-accent-cyan">Education</span>
            </div>
            <ul className="space-y-4">
              {education.map((e) => (
                <li key={e.school}>
                  <div className="font-medium">{e.degree}</div>
                  <div className="text-sm text-white/60">{e.school}</div>
                  <div className="mt-1 text-xs text-white/40">
                    {e.period} · {e.grade}
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="glass rounded-3xl p-6 lg:col-span-2"
          >
            <div className="mb-4 flex items-center gap-2 text-accent-pink">
              <Award className="h-5 w-5" />
              <span className="section-eyebrow !text-accent-pink">Certifications</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {certifications.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/80"
                >
                  {c}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
