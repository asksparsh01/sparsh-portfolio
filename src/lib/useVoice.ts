"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Voice hook using the browser's SpeechSynthesis API.
 * Picks the most natural-sounding voice available on the user's system,
 * preferring premium / enhanced / neural voices over the default robotic one.
 *
 * For an even more lifelike voice, swap with ElevenLabs by hitting an API
 * route that returns audio (see README → AI integrations).
 */
export function useVoice() {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    setSupported(true);

    const loadVoices = () => {
      const v = window.speechSynthesis.getVoices();
      if (v.length > 0) setVoices(v);
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  const pickBestVoice = useCallback((): SpeechSynthesisVoice | null => {
    if (!voices.length) return null;

    // Priority list — most natural first
    // macOS: "Samantha", "Daniel" (UK), "Karen" (AU), "Moira" (Irish), "Aaron"
    // macOS premium: "Ava (Premium)", "Allison (Premium)", "Tom (Premium)"
    // Chrome/Edge: "Microsoft Aria Online (Natural)", "Google UK English Male/Female"
    const priorities: RegExp[] = [
      /\(Premium\)/i,
      /\(Enhanced\)/i,
      /Natural/i,
      /Neural/i,
      /Microsoft (Aria|Guy|Jenny|Davis|Andrew)/i,
      /Google UK English (Male|Female)/i,
      /Google US English/i,
      /Daniel/i,
      /Samantha/i,
      /Karen/i,
      /Moira/i,
      /Aaron/i,
      /Tom/i,
      /Alex/i
    ];

    for (const re of priorities) {
      const v = voices.find((vv) => re.test(vv.name) && vv.lang.startsWith("en"));
      if (v) return v;
    }

    // Fallback: any English voice that isn't the default robotic one
    return (
      voices.find((v) => v.lang.startsWith("en") && !/microsoft david/i.test(v.name)) ||
      voices.find((v) => v.lang.startsWith("en")) ||
      voices[0]
    );
  }, [voices]);

  const speak = useCallback(
    (text: string, opts?: { rate?: number; pitch?: number }) => {
      if (!supported) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      // Slightly slower + slightly higher pitch = more natural & friendly
      u.rate = opts?.rate ?? 0.95;
      u.pitch = opts?.pitch ?? 1.05;
      u.volume = 1;

      const voice = pickBestVoice();
      if (voice) u.voice = voice;

      u.onstart = () => setSpeaking(true);
      u.onend = () => setSpeaking(false);
      u.onerror = () => setSpeaking(false);
      utterRef.current = u;
      window.speechSynthesis.speak(u);
    },
    [supported, pickBestVoice]
  );

  const stop = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }, [supported]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return { speak, stop, speaking, supported };
}
