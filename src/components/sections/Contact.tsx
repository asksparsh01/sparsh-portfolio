"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import { profile } from "@/data/profile";
import {
  Mail,
  Linkedin,
  Github,
  CalendarClock,
  ArrowUpRight
} from "lucide-react";

export default function Contact() {
  const cards = [
    {
      icon: Mail,
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      accent: "#7c5cff"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/sparsh09",
      href: profile.links.linkedin,
      accent: "#22d3ee"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/sparsh009",
      href: profile.links.github,
      accent: "#a3ff5c"
    }
  ];

  return (
    <section id="contact" className="relative px-6 py-32">
      <div className="container mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="05 / Let's build"
          title="Get in touch."
          subtitle="Open to data engineering roles in the UK and remote."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="glass-strong gradient-border relative overflow-hidden rounded-3xl p-8 lg:col-span-2"
          >
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/30 blur-3xl" />
            <h3 className="font-display text-3xl font-bold sm:text-4xl">
              Let's design <span className="text-gradient-aurora">what's next.</span>
            </h3>
            <p className="mt-3 max-w-lg text-white/70">
              Whether it's a medallion lakehouse, a real-time CDC pipeline, or
              an AI agent — happy to chat about it.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:scale-[1.02]"
                data-cursor="hover"
              >
                <Mail className="h-4 w-4" /> Email me
              </a>
              {profile.links.calendly && (
                <a
                  href={profile.links.calendly}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm text-white transition hover:bg-white/10"
                  data-cursor="hover"
                >
                  <CalendarClock className="h-4 w-4" /> Book a call
                </a>
              )}
            </div>
          </motion.div>

          {/* Quick contact tile */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="grid grid-cols-2 gap-3"
          >
            {cards.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="glass group relative flex flex-col justify-between rounded-2xl p-4 transition hover:bg-white/[0.07]"
                data-cursor="hover"
              >
                <div className="flex items-center justify-between">
                  <c.icon
                    className="h-5 w-5"
                    style={{ color: c.accent }}
                  />
                  <ArrowUpRight className="h-4 w-4 text-white/40 transition group-hover:text-white" />
                </div>
                <div className="mt-6">
                  <div className="text-xs uppercase tracking-wider text-white/50">
                    {c.label}
                  </div>
                  <div className="mt-0.5 truncate text-sm text-white/90">
                    {c.value}
                  </div>
                </div>
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
