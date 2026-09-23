"use client";

import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDown, Sparkles, Play, Database, Terminal, CalendarClock } from "lucide-react";
import { profile } from "@/data/profile";

const CoderAvatar = dynamic(() => import("@/components/avatar/CoderAvatar"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[300px] w-[300px] items-center justify-center sm:h-[380px] sm:w-[380px] md:h-[440px] md:w-[440px]">
      <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/20 border-t-accent" />
    </div>
  )
});

type Step = "python" | "python-output" | "sql" | "sql-output" | "done";

const PYTHON_CODE = `# discover_me.py
location = "London, UK"
years_of_experience = 4
stack = ["Azure", "Databricks", "dbt", "Snowflake"]

print(f"Currently in {location}")
print(f"Shipping data for {years_of_experience}+ years")`;

const SQL_CODE = `SELECT company, role, year
FROM career_timeline
WHERE engineer = 'Sparsh'
ORDER BY year DESC;`;

export default function Hero() {
  const [step, setStep] = useState<Step>("python");
  const [typedCode, setTypedCode] = useState("");

  // Type out Python code on mount
  useEffect(() => {
    if (step !== "python") return;
    let i = 0;
    setTypedCode("");
    const id = setInterval(() => {
      i += 1;
      setTypedCode(PYTHON_CODE.slice(0, i));
      if (i >= PYTHON_CODE.length) clearInterval(id);
    }, 18);
    return () => clearInterval(id);
  }, [step]);

  const runPython = () => setStep("python-output");

  const startSql = () => {
    setStep("sql");
    setTypedCode("");
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTypedCode(SQL_CODE.slice(0, i));
      if (i >= SQL_CODE.length) clearInterval(id);
    }, 22);
  };

  const runSql = () => setStep("sql-output");

  const enter = () => {
    setStep("done");
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 pt-24 md:pt-0">
      <div className="container mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
        {/* Left: Copy */}
        <div className="order-2 md:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-lime opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-lime" />
            </span>
            Available for Data Engineering roles
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
          >
            <span className="text-gradient">Hi, I&apos;m {profile.name}.</span>
            <br />
            <span className="text-gradient-aurora">{profile.title}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="mt-6 max-w-xl text-base text-white/70 sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          {/* Interactive code storytelling */}
          <a
            href={profile.links.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm transition hover:border-accent-cyan/40 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            data-cursor="hover"
          >
            <CalendarClock className="h-5 w-5 shrink-0 text-accent-cyan" />
            <span>
              <span className="block font-semibold text-white">Let’s connect · 30-minute chat</span>
              <span className="mt-0.5 block text-xs text-white/60">Master’s in the UK guidance, networking & ideas</span>
            </span>
          </a>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="mt-8 max-w-xl"
          >
            <CodeStory
              step={step}
              typedCode={typedCode}
              onRunPython={runPython}
              onRunSql={runSql}
              onStartSql={startSql}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={enter}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:scale-[1.02]"
              data-cursor="hover"
            >
              <Sparkles className="h-4 w-4" />
              Enter My World
              <span className="absolute inset-0 -z-10 bg-gradient-to-r from-accent via-accent-cyan to-accent-pink opacity-0 transition group-hover:opacity-100" />
            </button>
          </motion.div>
        </div>

        {/* Right: Avatar */}
        <div className="order-1 flex items-center justify-center md:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <CoderAvatar speaking={false} />
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
      >
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </motion.div>
    </section>
  );
}

/* ---------- Code Storytelling Component ---------- */

function CodeStory({
  step,
  typedCode,
  onRunPython,
  onRunSql,
  onStartSql
}: {
  step: Step;
  typedCode: string;
  onRunPython: () => void;
  onRunSql: () => void;
  onStartSql: () => void;
}) {
  const showPython = step === "python" || step === "python-output";
  const showSql = step === "sql" || step === "sql-output" || step === "done";

  return (
    <div className="space-y-4">
      {/* Python block */}
      <AnimatePresence>
        {showPython && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f1a]/90 backdrop-blur"
          >
            {/* Window header */}
            <div className="flex items-center justify-between border-b border-white/5 px-4 py-2">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
                <span className="ml-3 font-mono text-[11px] text-white/50">
                  discover_me.py
                </span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent-cyan">
                <Terminal className="h-3 w-3" />
                <span>Python</span>
              </div>
            </div>

            {/* Code */}
            <div className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
              <PythonCode code={typedCode} blink={step === "python"} />

              {/* Output */}
              <AnimatePresence>
                {step === "python-output" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-3 border-t border-white/10 pt-3"
                  >
                    <div className="font-mono text-[11px] uppercase tracking-wider text-white/40">
                      › Output
                    </div>
                    <div className="mt-1 space-y-0.5 font-mono text-[13px] text-accent-lime">
                      <div>Currently in London, UK 🇬🇧</div>
                      <div>Shipping data for 4+ years</div>
                    </div>
                    <div className="mt-2 text-xs italic text-white/55">
                      (For non-coders: I&apos;m a Data Engineer based in London with 4+ years of experience.)
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Action button */}
            <div className="flex items-center justify-between border-t border-white/5 bg-white/[0.02] px-4 py-2.5">
              <span className="font-mono text-[10px] text-white/40">
                {step === "python" ? "Press Run to execute" : "✓ Executed in 0.02s"}
              </span>
              {step === "python" ? (
                <button
                  onClick={onRunPython}
                  className="inline-flex items-center gap-1.5 rounded-md bg-accent-lime/15 px-3 py-1 text-xs font-semibold text-accent-lime transition hover:bg-accent-lime/25"
                  data-cursor="hover"
                >
                  <Play className="h-3 w-3 fill-current" />
                  Run
                </button>
              ) : (
                <button
                  onClick={onStartSql}
                  className="inline-flex items-center gap-1.5 rounded-md bg-accent-cyan/15 px-3 py-1 text-xs font-semibold text-accent-cyan transition hover:bg-accent-cyan/25"
                  data-cursor="hover"
                >
                  <Database className="h-3 w-3" />
                  Show my career
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SQL block */}
      <AnimatePresence>
        {showSql && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f1a]/90 backdrop-blur"
          >
            <div className="flex items-center justify-between border-b border-white/5 px-4 py-2">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
                <span className="ml-3 font-mono text-[11px] text-white/50">
                  career.sql
                </span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent-pink">
                <Database className="h-3 w-3" />
                <span>SQL</span>
              </div>
            </div>

            <div className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
              <SqlCode
                code={step === "sql" ? typedCode : SQL_CODE}
                blink={step === "sql"}
              />

              <AnimatePresence>
                {(step === "sql-output" || step === "done") && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-3 border-t border-white/10 pt-3"
                  >
                    <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-white/40">
                      › 4 rows returned
                    </div>
                    <div className="overflow-hidden rounded-lg border border-white/10">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-white/5 text-white/60">
                          <tr>
                            <th className="px-3 py-1.5 font-mono">company</th>
                            <th className="px-3 py-1.5 font-mono">role</th>
                            <th className="px-3 py-1.5 font-mono">year</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          <tr className="bg-white/[0.02]">
                            <td className="px-3 py-1.5 font-mono text-accent-lime">
                              Hastings Direct
                            </td>
                            <td className="px-3 py-1.5 font-mono text-white/80">
                              Data Engineer
                            </td>
                            <td className="px-3 py-1.5 font-mono text-accent-cyan">
                              2025
                            </td>
                          </tr>
                          <tr>
                            <td className="px-3 py-1.5 font-mono text-accent-lime">
                              Assentian
                            </td>
                            <td className="px-3 py-1.5 font-mono text-white/80">
                              Data Engineer
                            </td>
                            <td className="px-3 py-1.5 font-mono text-accent-cyan">
                              2024
                            </td>
                          </tr>
                          <tr className="bg-white/[0.02]">
                            <td className="px-3 py-1.5 font-mono text-accent-lime">
                              QMUL
                            </td>
                            <td className="px-3 py-1.5 font-mono text-white/80">
                              MSc · TA
                            </td>
                            <td className="px-3 py-1.5 font-mono text-accent-cyan">
                              2023
                            </td>
                          </tr>
                          <tr>
                            <td className="px-3 py-1.5 font-mono text-accent-lime">
                              Infosys
                            </td>
                            <td className="px-3 py-1.5 font-mono text-white/80">
                              Data Engineer
                            </td>
                            <td className="px-3 py-1.5 font-mono text-accent-cyan">
                              2020
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="mt-2 text-xs italic text-white/55">
                      (For non-coders: my career history — most recent first.)
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between border-t border-white/5 bg-white/[0.02] px-4 py-2.5">
              <span className="font-mono text-[10px] text-white/40">
                {step === "sql"
                  ? "Press Execute to query"
                  : step === "sql-output"
                  ? "✓ Query OK · 0.01s"
                  : "✓ Connected to career.db"}
              </span>
              {step === "sql" ? (
                <button
                  onClick={onRunSql}
                  className="inline-flex items-center gap-1.5 rounded-md bg-accent-pink/15 px-3 py-1 text-xs font-semibold text-accent-pink transition hover:bg-accent-pink/25"
                  data-cursor="hover"
                >
                  <Play className="h-3 w-3 fill-current" />
                  Execute
                </button>
              ) : (
                <span className="font-mono text-[10px] text-accent-lime">
                  ● connected
                </span>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- React-based syntax highlighters (no innerHTML, no leaks) ---------- */

const PY_KEYWORDS = new Set([
  "print", "def", "class", "import", "from", "return", "if", "else", "elif",
  "for", "in", "while", "True", "False", "None"
]);

function PythonCode({ code, blink }: { code: string; blink: boolean }) {
  const lines = code.split("\n");
  return (
    <pre className="whitespace-pre-wrap break-words text-white/90">
      {lines.map((line, li) => (
        <div key={li}>
          {tokenisePython(line)}
        </div>
      ))}
      {blink && (
        <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-accent-cyan align-middle" />
      )}
    </pre>
  );
}

function tokenisePython(line: string) {
  // Comment
  if (line.trim().startsWith("#")) {
    return <span className="text-white/40 italic">{line}</span>;
  }

  const out: React.ReactNode[] = [];
  // Tokenise by regex: strings (with optional f), keywords, identifiers, numbers, operators
  const regex = /(f?"[^"\n]*"|f?'[^'\n]*'|\b\d+\b|[a-zA-Z_]\w*|\s+|[^a-zA-Z_0-9\s])/g;
  let match;
  let key = 0;
  while ((match = regex.exec(line)) !== null) {
    const tok = match[0];
    key += 1;
    if (/^f?["']/.test(tok)) {
      // String — also highlight {var} interpolations
      const parts = tok.split(/(\{[^}]+\})/g);
      out.push(
        <span key={key} className="text-accent-lime">
          {parts.map((p, i) =>
            /^\{[^}]+\}$/.test(p) ? (
              <span key={i} className="text-accent-cyan">{p}</span>
            ) : (
              p
            )
          )}
        </span>
      );
    } else if (PY_KEYWORDS.has(tok)) {
      out.push(<span key={key} className="text-accent-pink">{tok}</span>);
    } else if (/^\d+$/.test(tok)) {
      out.push(<span key={key} className="text-[#fbbf24]">{tok}</span>);
    } else if (/^[a-zA-Z_]\w*$/.test(tok)) {
      // Variable assignment detection happens at line level, so just colour identifiers neutrally
      out.push(<span key={key} className="text-white/90">{tok}</span>);
    } else {
      out.push(<span key={key} className="text-white/60">{tok}</span>);
    }
  }
  return out;
}

const SQL_KEYWORDS = new Set([
  "SELECT", "FROM", "WHERE", "AND", "OR", "INSERT", "UPDATE", "DELETE",
  "JOIN", "LEFT", "RIGHT", "INNER", "ON", "GROUP", "BY", "ORDER", "LIMIT",
  "DESC", "ASC", "AS", "INTO", "VALUES"
]);

const SQL_TABLES = new Set(["career_timeline", "career", "engineer", "company", "role", "year", "name", "location"]);

function SqlCode({ code, blink }: { code: string; blink: boolean }) {
  const lines = code.split("\n");
  return (
    <pre className="whitespace-pre-wrap break-words text-white/90">
      {lines.map((line, li) => (
        <div key={li}>{tokeniseSql(line)}</div>
      ))}
      {blink && (
        <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-accent-pink align-middle" />
      )}
    </pre>
  );
}

function tokeniseSql(line: string) {
  if (line.trim().startsWith("--")) {
    return <span className="text-white/40 italic">{line}</span>;
  }
  const out: React.ReactNode[] = [];
  const regex = /('[^']*'|"[^"]*"|\b\d+\b|[a-zA-Z_]\w*|\s+|[^a-zA-Z_0-9\s])/g;
  let match;
  let key = 0;
  while ((match = regex.exec(line)) !== null) {
    const tok = match[0];
    key += 1;
    if (/^['"]/.test(tok)) {
      out.push(<span key={key} className="text-accent-lime">{tok}</span>);
    } else if (SQL_KEYWORDS.has(tok.toUpperCase()) && tok === tok.toUpperCase()) {
      out.push(
        <span key={key} className="font-semibold text-accent-pink">{tok}</span>
      );
    } else if (SQL_TABLES.has(tok)) {
      out.push(<span key={key} className="text-accent-cyan">{tok}</span>);
    } else if (/^\d+$/.test(tok)) {
      out.push(<span key={key} className="text-[#fbbf24]">{tok}</span>);
    } else if (/^[a-zA-Z_]\w*$/.test(tok)) {
      out.push(<span key={key} className="text-white/90">{tok}</span>);
    } else {
      out.push(<span key={key} className="text-white/60">{tok}</span>);
    }
  }
  return out;
}
