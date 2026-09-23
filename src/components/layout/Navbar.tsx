"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { profile } from "@/data/profile";
import { Briefcase, CalendarClock } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" }
];

export default function Navbar({
  onRecruiterMode
}: {
  onRecruiterMode?: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 32));

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="container mx-auto flex max-w-7xl items-center justify-between px-6">
        <Link
          href="#hero"
          className="group flex items-center gap-2 font-display text-lg font-semibold"
          data-cursor="hover"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-accent to-accent-cyan text-xs font-bold text-black">
            S
            <span className="absolute inset-0 rounded-md bg-gradient-to-br from-accent to-accent-cyan opacity-50 blur" />
          </span>
          <span className="text-white/90">{profile.shortName}</span>
        </Link>

        <nav
          className={`hidden items-center gap-1 rounded-full border border-white/10 px-2 py-1 text-sm md:flex ${
            scrolled ? "glass-strong" : "bg-white/5 backdrop-blur"
          }`}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-1.5 text-white/70 transition hover:bg-white/10 hover:text-white"
              data-cursor="hover"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.links.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-semibold text-black transition hover:bg-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-4"
            data-cursor="hover"
          >
            <CalendarClock className="h-3.5 w-3.5" />
            Book a chat
          </a>
        <button
          onClick={onRecruiterMode}
          className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-xs font-medium text-white transition hover:bg-accent/20"
          data-cursor="hover"
        >
          <Briefcase className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Recruiter Quick View</span>
          <span className="sm:hidden">Recruiter</span>
        </button>
        </div>
      </div>
    </motion.header>
  );
}
