import { NextRequest, NextResponse } from "next/server";
import { answerAsTwin } from "@/lib/digitalTwin";
import { profile, experience, skillGroups, projects } from "@/data/profile";

export const runtime = "edge";

const systemPrompt = `You are the digital twin of ${profile.name}, a ${profile.title} based in ${profile.location}.
Answer recruiter and visitor questions in first person, friendly, concise (max 4 sentences).
IMPORTANT: Never repeat an answer you already gave. If the user asks something you already answered, acknowledge it briefly and offer to go deeper or suggest a different topic.
Only use the facts below. If unsure, say so and point them to ${profile.email}.

PROFILE: ${profile.summary}

EXPERIENCE:
${experience.map((e) => `- ${e.role} @ ${e.company} (${e.period}): ${e.highlights.join(" | ")}`).join("\n")}

SKILLS:
${skillGroups.map((g) => `- ${g.name}: ${g.items.join(", ")}`).join("\n")}

PROJECTS:
${projects.map((p) => `- ${p.title}: ${p.description}`).join("\n")}
`;

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();
    if (typeof message !== "string" || !message.trim()) {
      return NextResponse.json({ reply: "Ask me anything about Sparsh." });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      // Use rule-based twin with history context
      return NextResponse.json({ reply: answerAsTwin(message, history) });
    }

    // Build messages array with history for LLM
    const chatMessages: { role: string; content: string }[] = [
      { role: "system", content: systemPrompt }
    ];

    // Parse history into messages
    if (history && typeof history === "string") {
      const lines = history.split("\n");
      for (const line of lines) {
        if (line.startsWith("User: ")) {
          chatMessages.push({ role: "user", content: line.slice(6) });
        } else if (line.startsWith("Sparsh: ")) {
          chatMessages.push({ role: "assistant", content: line.slice(8) });
        }
      }
    }

    // Add current message
    chatMessages.push({ role: "user", content: message });

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.6,
        max_tokens: 220,
        messages: chatMessages
      })
    });

    if (!res.ok) {
      return NextResponse.json({ reply: answerAsTwin(message, history) });
    }
    const data = await res.json();
    const reply =
      data?.choices?.[0]?.message?.content?.trim() || answerAsTwin(message, history);
    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      { reply: "Hmm, something went wrong. Try again or email Sparsh directly." },
      { status: 200 }
    );
  }
}
