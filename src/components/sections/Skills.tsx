"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import { skillGroups } from "@/data/profile";

export default function Skills() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="skills" className="relative px-6 py-32">
      <div className="container mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="02 / Toolkit"
          title="Skills universe."
          subtitle="A constellation of tools I use to design, build and ship data products at scale."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: gi * 0.05 }}
              className="glass group relative overflow-hidden rounded-3xl p-6"
              style={{
                boxShadow:
                  hovered && group.items.includes(hovered)
                    ? `0 0 60px -10px ${group.color}55`
                    : undefined
              }}
            >
              {/* Glow blob */}
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-30 blur-3xl transition-opacity group-hover:opacity-60"
                style={{ background: group.color }}
              />

              <div className="mb-4 flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: group.color, boxShadow: `0 0 12px ${group.color}` }}
                />
                <span className="section-eyebrow" style={{ color: group.color }}>
                  {group.name}
                </span>
              </div>

              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <button
                      onMouseEnter={() => setHovered(item)}
                      onMouseLeave={() => setHovered(null)}
                      className="group/chip relative rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-white/85 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
                      data-cursor="hover"
                    >
                      <span
                        className="absolute inset-0 -z-10 rounded-full opacity-0 transition-opacity group-hover/chip:opacity-100"
                        style={{
                          background: `radial-gradient(circle at center, ${group.color}33, transparent 70%)`
                        }}
                      />
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
