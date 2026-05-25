"use client";

import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-10">
      <div className="container mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-white/50 md:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. Crafted with Next.js,
          Three.js & Framer Motion.
        </p>
        <p className="font-mono text-xs">
          ‹ {profile.location} · {profile.title} ›
        </p>
      </div>
    </footer>
  );
}
