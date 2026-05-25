"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import { projects } from "@/data/profile";
import { ArrowUpRight, Github } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-32">
      <div className="container mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="04 / Selected work"
          title="Products & projects."
          subtitle="Each one shipped with measurable outcomes — speed, scale, or accuracy."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
              className="group glass relative overflow-hidden rounded-3xl p-7"
              data-cursor="hover"
            >
              {/* Animated bg blob */}
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-20 blur-3xl transition-all duration-700 group-hover:scale-125 group-hover:opacity-40"
                style={{ background: p.accent }}
              />

              {/* Architecture preview */}
              <ArchitecturePreview accent={p.accent} index={i} />

              <div className="mt-6 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/60">{p.blurb}</p>
                </div>
                {p.repo && (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/10 bg-white/5 p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
                    data-cursor="hover"
                    aria-label="View repo"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>

              <p className="mt-4 text-sm text-white/75">{p.description}</p>

              {/* Metrics */}
              <div className="mt-5 grid grid-cols-3 gap-3">
                {p.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-center"
                  >
                    <div
                      className="font-display text-lg font-bold"
                      style={{ color: p.accent }}
                    >
                      {m.value}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-white/50">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Stack */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/70"
                  >
                    {s}
                  </span>
                ))}
              </div>

              {p.repo && (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm text-white/80 transition hover:text-white"
                  data-cursor="hover"
                >
                  <Github className="h-4 w-4" />
                  View on GitHub
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArchitecturePreview({
  accent,
  index
}: {
  accent: string;
  index: number;
}) {
  // A small SVG diagram that varies subtly per project
  const labels =
    index === 0
      ? ["Sources", "Bronze", "Silver", "Gold"]
      : index === 1
      ? ["Frames", "YOLOv9", "CNN-LSTM", "Alerts"]
      : ["Bike/Van/Car/Home", "ADF", "dbt", "Analytics"];

  return (
    <div className="relative h-32 w-full overflow-hidden rounded-2xl border border-white/10 bg-black/30">
      <div className="absolute inset-0 bg-grid-faint [background-size:24px_24px] opacity-50" />
      <svg viewBox="0 0 400 120" className="relative h-full w-full">
        <defs>
          <linearGradient id={`g-${index}`} x1="0" x2="1">
            <stop offset="0" stopColor={accent} stopOpacity="0.9" />
            <stop offset="1" stopColor="#22d3ee" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect
              x={20 + i * 95}
              y={40}
              width={70}
              height={40}
              rx={8}
              fill="rgba(255,255,255,0.04)"
              stroke="rgba(255,255,255,0.15)"
            />
            <text
              x={20 + i * 95 + 35}
              y={64}
              textAnchor="middle"
              fontSize="10"
              fontFamily="monospace"
              fill="rgba(255,255,255,0.85)"
            >
              {labels[i]}
            </text>
            {i < 3 && (
              <line
                x1={90 + i * 95}
                y1={60}
                x2={115 + i * 95}
                y2={60}
                stroke={`url(#g-${index})`}
                strokeWidth={2}
                strokeDasharray="3 3"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="0"
                  to="-12"
                  dur="1.2s"
                  repeatCount="indefinite"
                />
              </line>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
