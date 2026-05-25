"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import {
  X,
  Mail,
  Linkedin,
  Github,
  Award,
  CheckCircle2
} from "lucide-react";
import { profile, stats, certifications, experience } from "@/data/profile";

export default function RecruiterModal({
  open,
  onClose
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const wins = experience.flatMap((e) => e.highlights.slice(0, 1));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 backdrop-blur-md p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 30, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 30, scale: 0.96, opacity: 0 }}
            transition={{ type: "spring", damping: 22, stiffness: 220 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/10 p-8"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/5 p-2 transition hover:bg-white/10"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="section-eyebrow text-accent-cyan">Recruiter quick view</div>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              <span className="text-gradient">{profile.name}</span> —{" "}
              <span className="text-white/80">{profile.title}</span>
            </h2>
            <p className="mt-3 text-white/70">{profile.summary}</p>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center"
                >
                  <div className="font-display text-2xl font-bold text-gradient-aurora">
                    {s.value}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-white/50">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Wins */}
            <div className="mt-6">
              <div className="section-eyebrow mb-3 text-accent">Career wins</div>
              <ul className="space-y-2">
                {wins.map((w) => (
                  <li key={w} className="flex gap-2 text-sm text-white/80">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-lime" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Certs */}
            <div className="mt-6">
              <div className="section-eyebrow mb-3 flex items-center gap-2 text-accent-pink">
                <Award className="h-3.5 w-3.5" /> Certifications
              </div>
              <div className="flex flex-wrap gap-2">
                {certifications.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm text-white transition hover:bg-white/10"
              >
                <Mail className="h-4 w-4" /> Email
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm text-white transition hover:bg-white/10"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm text-white transition hover:bg-white/10"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
