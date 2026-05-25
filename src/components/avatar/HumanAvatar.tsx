"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Suspense, useEffect, useRef, useState } from "react";

// Dynamically import lottie-react to avoid SSR issues
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

/**
 * Animated human avatar using Lottie — smooth, professional, Apple/Meta style.
 * Uses a high-quality animated male character from LottieFiles CDN.
 *
 * To change the avatar animation:
 * 1. Go to https://lottiefiles.com and search for "male avatar" or "developer"
 * 2. Download the JSON file
 * 3. Place it in /public/avatar.json
 * 4. Change AVATAR_URL to "/avatar.json"
 */

// Local avatar animations — stored in /public, no CDN dependency
// To change: go to lottiefiles.com, download a JSON you like, save as public/avatar.json
const AVATAR_URLS = [
  "/avatar-pro.json",
  "/avatar.json",
  "/avatar-alt.json"
];

function AvatarLoader({ speaking }: { speaking: boolean }) {
  const [animData, setAnimData] = useState<object | null>(null);
  const [error, setError] = useState(false);
  const lottieRef = useRef<any>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadAnimation() {
      for (const url of AVATAR_URLS) {
        try {
          const res = await fetch(url);
          if (!res.ok) continue;
          const data = await res.json();
          if (!cancelled) {
            setAnimData(data);
            return;
          }
        } catch {
          continue;
        }
      }
      // Also try local fallback
      try {
        const res = await fetch("/avatar.json");
        if (res.ok) {
          const data = await res.json();
          if (!cancelled) {
            setAnimData(data);
            return;
          }
        }
      } catch {}
      if (!cancelled) setError(true);
    }

    loadAnimation();
    return () => { cancelled = true; };
  }, []);

  // Speed up animation when speaking
  useEffect(() => {
    if (lottieRef.current) {
      lottieRef.current.setSpeed(speaking ? 1.5 : 1);
    }
  }, [speaking]);

  if (error) {
    return <FallbackAvatar speaking={speaking} />;
  }

  if (!animData) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-accent" />
      </div>
    );
  }

  return (
    <Lottie
      lottieRef={lottieRef}
      animationData={animData}
      loop
      autoplay
      className="h-full w-full"
    />
  );
}

function FallbackAvatar({ speaking }: { speaking: boolean }) {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <motion.div
        animate={{
          scale: speaking ? [1, 1.05, 1] : [1, 1.02, 1],
          rotate: [0, 2, -2, 0]
        }}
        transition={{ duration: speaking ? 0.8 : 3, repeat: Infinity }}
        className="text-8xl"
      >
        👨‍💻
      </motion.div>
    </div>
  );
}

export default function HumanAvatar({ speaking = false }: { speaking?: boolean }) {
  return (
    <div className="relative h-[300px] w-[300px] sm:h-[380px] sm:w-[380px] md:h-[440px] md:w-[440px]">
      {/* Outer glow pulse */}
      <motion.div
        animate={{
          scale: speaking ? [1, 1.08, 1] : [1, 1.03, 1],
          opacity: speaking ? [0.4, 0.7, 0.4] : [0.25, 0.45, 0.25]
        }}
        transition={{ duration: speaking ? 1.2 : 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-full bg-gradient-to-br from-accent/40 via-accent-cyan/30 to-accent-pink/20 blur-3xl"
      />

      {/* Orbital ring 1 */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute inset-3 rounded-full border border-accent/20"
      >
        <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_12px_rgba(124,92,255,0.8)]" />
      </motion.div>

      {/* Orbital ring 2 */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        className="absolute inset-8 rounded-full border border-accent-cyan/15"
      >
        <div className="absolute -bottom-1 right-6 h-1.5 w-1.5 rounded-full bg-accent-cyan shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
      </motion.div>

      {/* Avatar container with Lottie animation */}
      <div className="absolute inset-10 overflow-hidden rounded-full border-2 border-white/10 bg-gradient-to-b from-[#12141f] to-[#0a0c14] p-4">
        <Suspense
          fallback={
            <div className="flex h-full w-full items-center justify-center">
              <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-accent" />
            </div>
          }
        >
          <AvatarLoader speaking={speaking} />
        </Suspense>
      </div>

      {/* Data engineering floating tech labels — covers the CSS/HTML/PHP text in animation */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-2 top-[30%] sm:left-4"
      >
        <div className="glass rounded-lg px-2 py-1">
          <span className="font-mono text-[9px] font-bold text-accent-cyan">Python</span>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute right-1 top-[35%] sm:right-3"
      >
        <div className="glass rounded-lg px-2 py-1">
          <span className="font-mono text-[9px] font-bold text-accent">SQL</span>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute left-0 top-[55%] sm:left-2"
      >
        <div className="glass rounded-lg px-2 py-1">
          <span className="font-mono text-[9px] font-bold text-accent-lime">Spark</span>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
        className="absolute right-0 top-[55%] sm:right-2"
      >
        <div className="glass rounded-lg px-2 py-1">
          <span className="font-mono text-[9px] font-bold text-accent-pink">Azure</span>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
        className="absolute left-4 top-[72%] sm:left-6"
      >
        <div className="glass rounded-lg px-2 py-1">
          <span className="font-mono text-[9px] font-bold text-[#fbbf24]">dbt</span>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
        className="absolute right-3 top-[72%] sm:right-5"
      >
        <div className="glass rounded-lg px-2 py-1">
          <span className="font-mono text-[9px] font-bold text-accent-cyan">ETL</span>
        </div>
      </motion.div>

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -12, 0],
            opacity: [0.2, 0.6, 0.2]
          }}
          transition={{
            duration: 2.5 + i * 0.4,
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeInOut"
          }}
          className="absolute h-1 w-1 rounded-full"
          style={{
            background: i % 3 === 0 ? "#7c5cff" : i % 3 === 1 ? "#22d3ee" : "#a3ff5c",
            top: `${18 + i * 11}%`,
            left: i % 2 === 0 ? `${6 + i * 2}%` : `${82 + i * 2}%`,
            boxShadow: `0 0 6px ${i % 3 === 0 ? "#7c5cff" : i % 3 === 1 ? "#22d3ee" : "#a3ff5c"}`
          }}
        />
      ))}

      {/* Speaking indicator */}
      {speaking && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-end gap-0.5"
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ scaleY: [0.4, 1, 0.4] }}
              transition={{
                duration: 0.45,
                repeat: Infinity,
                delay: i * 0.08,
                ease: "easeInOut"
              }}
              className="h-4 w-1 origin-bottom rounded-full bg-accent-cyan"
            />
          ))}
        </motion.div>
      )}

      {/* "Say Hi" greeting badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute -right-2 top-1/4 sm:right-0"
      >
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="glass rounded-2xl px-3 py-2"
        >
          <span className="text-lg">👋</span>
          <span className="ml-1.5 font-mono text-[10px] uppercase tracking-wider text-white/70">
            Hi there!
          </span>
        </motion.div>
      </motion.div>

      {/* Status badge */}
      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2">
        <div className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-lime opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-lime" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-white/70">
            Online
          </span>
        </div>
      </div>
    </div>
  );
}
