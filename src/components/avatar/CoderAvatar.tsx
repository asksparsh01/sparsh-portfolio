"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId } from "react";

export default function CoderAvatar({ speaking = false }: { speaking?: boolean }) {
  const reduced = useReducedMotion();
  const id = useId().replace(/:/g, "");
  const loop = { duration: speaking ? 1.5 : 4, repeat: Infinity, ease: "easeInOut" as const };
  return (
    <div className="relative aspect-square w-[min(440px,85vw)] max-w-full">
      <div aria-hidden="true" className="absolute inset-[15%] rounded-full bg-accent/20 blur-3xl" />
      <svg role="img" aria-labelledby={`${id}-title`} viewBox="0 0 440 440" className="relative h-full w-full">
        <title id={`${id}-title`}>Animated coder wearing headphones, building data pipelines at a laptop</title>
        <defs>
          <linearGradient id={`${id}-hoodie`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#6251b8" /><stop offset="1" stopColor="#211c48" /></linearGradient>
          <linearGradient id={`${id}-laptop`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#253347" /><stop offset="1" stopColor="#0b111e" /></linearGradient>
          <linearGradient id={`${id}-edge`}><stop stopColor="#8b5cf6" /><stop offset="1" stopColor="#22d3ee" /></linearGradient>
          <radialGradient id={`${id}-halo`}><stop stopColor="#7c5cff" stopOpacity=".18" /><stop offset="1" stopColor="#7c5cff" stopOpacity="0" /></radialGradient>
        </defs>
        <circle cx="220" cy="222" r="198" fill={`url(#${id}-halo)`} />
        <circle cx="220" cy="222" r="173" fill="none" stroke="#7c5cff" strokeOpacity=".15" strokeDasharray="3 9" />
        <motion.g animate={reduced ? {} : { rotate: 360 }} transition={{ duration: 45, repeat: Infinity, ease: "linear" }} style={{ transformOrigin: "220px 222px" }}>
          <ellipse cx="220" cy="222" rx="192" ry="145" fill="none" stroke="#22d3ee" strokeOpacity=".1" /><circle cx="412" cy="222" r="3" fill="#22d3ee" />
        </motion.g>
        <ellipse cx="220" cy="370" rx="152" ry="17" fill="#050811" /><ellipse cx="220" cy="369" rx="128" ry="8" fill="#22d3ee" opacity=".07" />
        <motion.g animate={reduced ? {} : { y: [0, -7, 0] }} transition={loop}>
          <rect x="34" y="96" width="139" height="94" rx="12" fill="#101624" stroke="#566580" strokeOpacity=".5" /><path d="M34 119 H173" stroke="#ffffff" strokeOpacity=".08" />
          <circle cx="46" cy="108" r="2.5" fill="#f472b6" /><circle cx="55" cy="108" r="2.5" fill="#fbbf24" /><circle cx="64" cy="108" r="2.5" fill="#a3e635" />
          <text x="83" y="111" fill="#94a3b8" fontSize="7" fontFamily="monospace">pipeline.py</text><text x="47" y="139" fill="#c4b5fd" fontSize="9" fontFamily="monospace">def build():</text><text x="56" y="155" fill="#67e8f9" fontSize="9" fontFamily="monospace">data.transform()</text>
          <motion.rect x="56" y="167" width="68" height="3" rx="1.5" fill="#64748b" animate={reduced ? {} : { width: [28, 91, 28] }} transition={{ ...loop, duration: 5 }} /><motion.rect x="131" y="165" width="5" height="8" fill="#a3e635" animate={reduced ? {} : { opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} />
        </motion.g>
        <motion.g animate={reduced ? {} : { y: [0, 2, 0], rotate: [0, -1, 0] }} transition={loop} style={{ transformOrigin: "220px 244px" }}>
          <path d="M151 297 Q151 229 188 219 L250 219 Q289 230 291 297 L281 336 H162Z" fill={`url(#${id}-hoodie)`} stroke="#8b7acb" strokeOpacity=".45" /><path d="M188 225 L218 255 L249 225 M218 255 V299" fill="none" stroke="#b4a2ed" strokeOpacity=".35" strokeWidth="2" />
          <path d="M201 204 V226 Q219 244 237 226 V203" fill="#c58b74" /><ellipse cx="220" cy="172" rx="44" ry="54" fill="#dda58c" />
          <path d="M176 174 Q162 127 193 111 Q211 99 239 109 Q272 113 265 167 L254 158 L249 135 Q215 153 192 135 L184 169Z" fill="#182035" /><path d="M186 128 Q215 111 248 124" fill="none" stroke="#3c4563" strokeWidth="5" strokeLinecap="round" />
          <path d="M171 173 V156 Q170 103 220 103 Q270 103 269 156 V173" fill="none" stroke="#0b1020" strokeWidth="10" /><path d="M174 146 Q178 106 220 106 Q262 106 267 146" fill="none" stroke="#a78bfa" strokeWidth="3" />
          <rect x="164" y="155" width="16" height="36" rx="7" fill="#222b43" stroke="#22d3ee" strokeWidth="2" /><rect x="260" y="155" width="16" height="36" rx="7" fill="#222b43" stroke="#a78bfa" strokeWidth="2" />
          <g fill="#141d31" stroke="#48546a" strokeWidth="2"><rect x="189" y="161" width="26" height="18" rx="6" /><rect x="225" y="161" width="26" height="18" rx="6" /><path d="M215 167 H225" /></g>
          <path d="M194 166 H208 M230 166 H244" stroke="#67e8f9" strokeOpacity=".6" strokeWidth="2" /><path d="M212 197 Q220 203 229 196" fill="none" stroke="#824f48" strokeWidth="2" strokeLinecap="round" /><path d="M268 184 Q266 205 242 205" fill="none" stroke="#64748b" strokeWidth="3" /><rect x="235" y="202" width="12" height="6" rx="3" fill="#22d3ee" />
        </motion.g>
        <path d="M166 261 L146 311 L191 318 M276 261 L294 311 L251 318" fill="none" stroke="#514384" strokeWidth="23" strokeLinecap="round" />
        {[0, 1].map((hand) => <motion.ellipse key={hand} cx={hand ? 252 : 190} cy="274" rx="17" ry="9" fill="#dda58c" animate={reduced ? {} : { y: [0, -3, 0] }} transition={{ duration: .45, delay: hand * .22, repeat: Infinity }} />)}
        <path d="M138 285 Q137 278 145 278 H295 Q303 278 302 285 L287 351 H153Z" fill={`url(#${id}-laptop)`} stroke={`url(#${id}-edge)`} strokeWidth="1.5" /><path d="M126 351 H314 L301 361 H139Z" fill="#293449" stroke="#5e6c85" strokeOpacity=".5" /><path d="M199 352 H241 L237 355 H203Z" fill="#0c1220" />
        <motion.g animate={reduced ? {} : { opacity: [.6, 1, .6] }} transition={loop}><path d="M209 305 L199 315 L209 325 M231 305 L241 315 L231 325 M224 300 L216 330" fill="none" stroke="#67e8f9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></motion.g>
        <motion.g animate={reduced ? {} : { y: [0, 6, 0] }} transition={{ ...loop, delay: .6 }}>
          <rect x="295" y="191" width="114" height="70" rx="12" fill="#101624" stroke="#22d3ee" strokeOpacity=".35" /><text x="307" y="209" fill="#94a3b8" fontSize="8" fontFamily="monospace">DATA PIPELINE</text><path d="M315 232 H387" stroke="#334155" strokeWidth="2" />
          {[315, 351, 387].map((x, i) => <g key={x}><rect x={x - 8} y="224" width="16" height="16" rx="4" fill="#151e30" stroke={["#a78bfa", "#22d3ee", "#a3e635"][i]} /><motion.circle cx={x} cy="232" r="3" fill={["#a78bfa", "#22d3ee", "#a3e635"][i]} animate={reduced ? {} : { opacity: [.25, 1, .25] }} transition={{ duration: 2.4, repeat: Infinity, delay: i * .5 }} /></g>)}
          <text x="307" y="252" fill="#64748b" fontSize="6.5" fontFamily="monospace">INGEST → REFINE → SHIP</text>
        </motion.g>
        <g fontFamily="monospace" fontSize="10"><rect x="52" y="269" width="70" height="27" rx="8" fill="#13192a" stroke="#a78bfa" strokeOpacity=".3" /><text x="65" y="287" fill="#c4b5fd">Python</text><rect x="320" y="305" width="58" height="27" rx="8" fill="#13192a" stroke="#22d3ee" strokeOpacity=".3" /><text x="333" y="323" fill="#67e8f9">SQL</text></g>
        <rect x="134" y="392" width="172" height="26" rx="13" fill="#111827" stroke="#ffffff" strokeOpacity=".1" /><circle cx="149" cy="405" r="3" fill="#a3e635" /><text x="160" y="409" fill="#cbd5e1" fontSize="9" fontFamily="monospace">BUILDING WITH DATA</text>
      </svg>
    </div>
  );
}
