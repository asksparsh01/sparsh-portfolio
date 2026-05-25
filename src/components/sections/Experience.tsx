"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import { experience } from "@/data/profile";
import { Building2, Sparkles } from "lucide-react";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="relative px-6 py-32">
      <div className="container mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="03 / Career"
          title="Where I've shipped."
          subtitle="From SQL Server modernisation to medallion lakehouses and AI pipelines."
        />

        <div ref={ref} className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 h-full w-px bg-white/10 md:left-1/2 md:-translate-x-1/2">
            <motion.div
              style={{ height: lineHeight }}
              className="w-px bg-gradient-to-b from-accent via-accent-cyan to-accent-pink"
            />
          </div>

          <ul className="space-y-16">
            {experience.map((job, i) => {
              const left = i % 2 === 0;
              return (
                <motion.li
                  key={job.company}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7 }}
                  className={`relative grid gap-6 md:grid-cols-2 ${
                    left ? "" : "md:[direction:rtl]"
                  }`}
                >
                  {/* Node */}
                  <span className="absolute left-4 top-3 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_20px_4px_rgba(124,92,255,0.5)] md:left-1/2" />

                  {/* Card */}
                  <div className={`md:[direction:ltr] ${left ? "md:pr-12" : "md:col-start-2 md:pl-12"} pl-10 md:pl-0`}>
                    <div className="glass gradient-border rounded-3xl p-6 transition hover:bg-white/[0.06]">
                      <div className="mb-3 flex items-center gap-2 text-xs text-white/50">
                        <Building2 className="h-3.5 w-3.5" />
                        <span>{job.location}</span>
                        <span>·</span>
                        <span>{job.period}</span>
                      </div>
                      <h3 className="font-display text-xl font-semibold">
                        {job.role}
                      </h3>
                      <div className="text-accent-cyan">{job.company}</div>

                      <ul className="mt-4 space-y-2.5">
                        {job.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex gap-2 text-sm text-white/75"
                          >
                            <Sparkles className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-accent" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {job.stack.map((s) => (
                          <span
                            key={s}
                            className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/70"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
