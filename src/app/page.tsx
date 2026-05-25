"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Assistant from "@/components/assistant/Assistant";
import RecruiterModal from "@/components/recruiter/RecruiterModal";
import Loader from "@/components/effects/Loader";

// Three.js bg should not run on SSR
const ParticleField = dynamic(
  () => import("@/components/three/ParticleField"),
  { ssr: false }
);

export default function HomePage() {
  const [recruiterOpen, setRecruiterOpen] = useState(false);

  return (
    <>
      <Loader />
      <ParticleField />
      <Navbar onRecruiterMode={() => setRecruiterOpen(true)} />

      <main id="hero" className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />
      <Assistant />
      <RecruiterModal
        open={recruiterOpen}
        onClose={() => setRecruiterOpen(false)}
      />
    </>
  );
}
