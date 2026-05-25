# Sparsh — AI-Powered Cinematic Portfolio

A futuristic, AI-powered portfolio for **Sparsh S** — Data & AI Engineer.
Built with Next.js 14 (App Router), TypeScript, Tailwind, Framer Motion, Three.js, and an optional OpenAI digital-twin chatbot.

> Not a portfolio. A digital identity.

---

## ✨ Features

- **Cinematic hero** with a 3D AI avatar (Three.js), voice narration, and animated subtitles
- **Three.js particle/nebula background** across the entire site
- **Custom cursor + scroll progress** + grain overlay
- **About / Skills universe / Animated career timeline / Projects** with architecture mini-diagrams
- **AI Assistant ("Digital Twin")** — chat that answers recruiter questions
  - Works out of the box via a rule-based fallback
  - Plug in `OPENAI_API_KEY` to upgrade to GPT-4o-mini
- **Recruiter Quick View** modal — instant summary, wins, certs, downloadable resume
- **Voice intro** via the browser's SpeechSynthesis API (no API key needed)
- **SEO ready** — metadata, OG tags, sitemap, robots
- **A11y** — keyboard navigation, reduced-motion support, semantic HTML
- **Production-grade** — typed, modular, edge-runtime API, no heavy deps

---

## 🚀 Quick start

```bash
# 1. Install
npm install

# 2. Run in dev
npm run dev
# → open http://localhost:3000

# 3. Build for prod
npm run build
npm start
```

Node 18.17+ recommended.

---

## 📁 Project structure

```
.
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── resume.pdf            # ← drop your CV here
├── src/
│   ├── app/
│   │   ├── api/chat/route.ts # AI digital-twin endpoint (edge)
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── assistant/        # AI chat widget
│   │   ├── avatar/           # 3D AI avatar
│   │   ├── effects/          # Cursor, scroll, loader, analytics
│   │   ├── layout/           # Navbar, Footer
│   │   ├── recruiter/        # Recruiter Quick View modal
│   │   ├── sections/         # Hero, About, Skills, Experience, Projects, Contact
│   │   ├── three/            # Particle / nebula background
│   │   └── ui/               # Shared primitives
│   ├── data/
│   │   └── profile.ts        # ← all CV data lives here. Edit me.
│   └── lib/
│       ├── digitalTwin.ts    # rule-based chat fallback
│       └── useVoice.ts       # SpeechSynthesis hook
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## ✏️ Edit your content

All content lives in **one file**: [`src/data/profile.ts`](./src/data/profile.ts).

Update:
- `profile` → name, title, links, summary, intro narration
- `skillGroups` → categorised tech skills
- `experience` → roles, highlights, stack
- `projects` → showcase projects + metrics
- `certifications`, `education`, `stats`

Then drop your CV at `public/resume.pdf`.

---

## 🔧 Environment variables

Copy `.env.example` to `.env.local` and fill in what you want.
**Everything is optional** — the site works with no env vars.

| Variable | Purpose | Required |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Used for OG tags + sitemap | No |
| `NEXT_PUBLIC_CALENDLY_URL` | Shows "Book a call" button | No |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID | No |
| `OPENAI_API_KEY` | Upgrade chat to GPT-4o-mini | No |
| `ELEVENLABS_API_KEY` + `ELEVENLABS_VOICE_ID` | Premium voice narration | No |

---

## 🤖 AI integrations

### Digital twin (chat)

Out of the box, the chat uses a **rule-based fallback** in `src/lib/digitalTwin.ts` — pattern-matches on the question and answers from your CV data. No API needed.

To upgrade to a real LLM:

```bash
# .env.local
OPENAI_API_KEY=sk-...
```

The endpoint is at `src/app/api/chat/route.ts` (edge runtime). It:
1. Builds a system prompt from your `profile.ts` data
2. Sends to `gpt-4o-mini`
3. Falls back to the rule-based twin on any error

Swap models, providers (Anthropic, Groq, Vercel AI SDK), or self-host — same shape.

### Voice narration

Default uses **`window.speechSynthesis`** — works in every modern browser, no key required. Press "Unmute Avatar" on the hero.

To upgrade to **ElevenLabs** (lifelike voice):
1. Add `ELEVENLABS_API_KEY` and `ELEVENLABS_VOICE_ID` to `.env.local`
2. Create `src/app/api/voice/route.ts` that proxies to ElevenLabs `/text-to-speech/{voice_id}` and returns `audio/mpeg`
3. In `Hero.tsx`, replace `useVoice().speak()` with `new Audio('/api/voice?text=...').play()`

For a **video avatar**: integrate [HeyGen Streaming Avatar](https://docs.heygen.com/docs/streaming-avatar-sdk) or [Tavus Conversational Video](https://docs.tavus.io/) and replace `<AIAvatar />` in `Hero.tsx` with their `<iframe>` / SDK component. The rest of the page is unchanged.

For **Vapi voice assistant**: drop `<script src="https://cdn.vapi.ai/web-sdk.js"></script>` into `layout.tsx` and call `vapi.start({ assistant: '...' })` from a button.

---

## 🌍 Deploy on Vercel (free, recommended)

1. Push the project to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Vercel auto-detects Next.js — click **Deploy**.
4. (Optional) In **Project → Settings → Environment Variables**, add any keys from `.env.example`.
5. You're live at `your-project.vercel.app` ✅

### Custom domain
1. **Project → Settings → Domains → Add**
2. Type `yourdomain.com` (and `www.yourdomain.com`)
3. At your registrar (Namecheap, Cloudflare, GoDaddy), add the DNS records Vercel shows you:
   - `A` record `@` → `76.76.21.21`
   - `CNAME` `www` → `cname.vercel-dns.com`
4. Wait 5–60 min for propagation. SSL is automatic.

### Other free hosts
- **Netlify** — same flow; works without changes.
- **Cloudflare Pages** — set build command `npm run build`, output `.next`, framework preset Next.js.
- **Railway / Render** — Node 18+, run `npm run build && npm start`.

---

## 📊 Analytics

Add a Google Analytics 4 measurement ID to `.env.local`:
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```
The `Analytics` component injects gtag automatically with anonymized IPs. Or replace with **Plausible** / **Vercel Analytics** in `src/components/effects/Analytics.tsx`.

For Vercel-native analytics:
```bash
npm i @vercel/analytics
```
Then in `layout.tsx`:
```tsx
import { Analytics } from "@vercel/analytics/react";
// ...inside <body>
<Analytics />
```

---

## 🔍 SEO checklist

- [x] Title + description metadata in `layout.tsx`
- [x] OpenGraph + Twitter cards
- [x] `sitemap.xml` + `robots.txt`
- [x] Semantic HTML (header / main / section / footer)
- [x] Pre-rendered static homepage
- [ ] Add an OG image at `public/og.png` (1200×630). Recommended: a screenshot of the hero.
- [ ] Submit your sitemap to [Google Search Console](https://search.google.com/search-console).
- [ ] Add structured data (`<script type="application/ld+json">`) for `Person` schema if you want rich results.

---

## 🎨 Design system

| | |
|---|---|
| **Bg** | `#05060a` (near-black) |
| **Accent** | `#7c5cff` purple, `#22d3ee` cyan, `#ff4fd8` pink, `#a3ff5c` lime |
| **Type** | Inter (UI), Space Grotesk (display), JetBrains Mono (code) |
| **Vibe** | Glassmorphism + cyberpunk + Apple-level polish |

All tokens in `tailwind.config.ts`. Globals in `src/app/globals.css`.

---

## ⚡ Performance tips

- Three.js scene capped at `dpr={[1, 1.5]}` — sharp on retina, kind on GPUs.
- `framer-motion` and `lucide-react` imports are tree-shaken via `optimizePackageImports`.
- ParticleField is dynamically imported with `ssr: false` — zero impact on first byte.
- Subtitle animation runs CSS-side, not JS-side.
- `prefers-reduced-motion` respected globally.

If you want to squeeze more:
- Replace the avatar's icosahedron with a static SVG on mobile.
- Set a `media` query that disables `<ParticleField />` under 768px.
- Self-host fonts (already optimised by `next/font`).

---

## ♿ Accessibility

- All interactive elements use `<button>` / `<a>` semantics.
- `aria-label` on icon-only controls.
- Keyboard: `Esc` closes recruiter modal, focus rings preserved.
- Reduced-motion users see static layouts.

For full WCAG validation, run [Lighthouse](https://developer.chrome.com/docs/lighthouse) and test with a screen reader (VoiceOver / NVDA).

---

## 🐛 Troubleshooting

**Voice doesn't play?** Browsers block `speechSynthesis` until the first user interaction. Click "Unmute Avatar" once — then it speaks.

**Three.js black screen?** WebGL might be disabled. Hard-refresh, or remove `<ParticleField />` from `page.tsx`.

**`npm install` fails on Node <18?** Upgrade to Node 18.17+. The Next.js 14 minimum.

---

## 📜 License

MIT — yours to fork, remix, ship. A small ⭐ would mean the world.

Built with ☕ in London by [Sparsh](https://linkedin.com/in/sparsh09).
