import { topics } from "@/lib/content/topics";
import { knowledge, type KnowledgeEntry } from "./knowledge";
import type { AskProvider, AskResponse, ChatMessage } from "./types";

const normalise = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim();

// Very short keywords such as "rag" or "ml" must match whole words only.
function hasKeyword(text: string, keyword: string) {
  const kw = keyword.toLowerCase();
  if (kw.length <= 3) {
    return new RegExp(`(^|\\s)${kw}(\\s|$)`).test(text);
  }
  return text.includes(kw);
}

function score(text: string, entry: KnowledgeEntry) {
  return entry.keywords.reduce(
    (total, kw) => (hasKeyword(text, kw) ? total + Math.max(1, kw.split(" ").length) : total),
    0,
  );
}

const greeting = /^(hi|hello|hey|namaste|salam|yo|good (morning|afternoon|evening))\b/;

export function answerFromNotes(question: string): AskResponse {
  const text = normalise(question);

  if (greeting.test(text) && text.split(" ").length <= 4) {
    return {
      answer:
        "Hey, I'm Bhai. Ask me about AI in plain language, for example what an LLM is, how RAG works or where to begin. Pick a suggested question or type your own.",
      sources: [{ title: "Browse all topics", href: "/learn/" }],
    };
  }

  const ranked = knowledge
    .map((entry) => ({ entry, points: score(text, entry) }))
    .filter((r) => r.points > 0)
    .sort((a, b) => b.points - a.points);

  if (ranked.length === 0) {
    return {
      answer:
        "I don't have a built-in note on that yet. In demo mode I can explain the core topics below in simple language. Live answers to any question need an AI service connected, which isn't switched on for this site yet.",
      sources: topics.slice(0, 4).map((t) => ({ title: t.title, href: `/learn/${t.slug}/` })),
    };
  }

  const best = ranked[0].entry;
  const paragraphs = [best.answer];
  if (best.example) paragraphs.push(`For example: ${best.example}`);
  return { answer: paragraphs.join("\n\n"), sources: best.sources };
}

export const demoProvider: AskProvider = {
  mode: "demo",
  async ask(history: ChatMessage[]) {
    const last = [...history].reverse().find((m) => m.role === "user");
    await new Promise((resolve) => setTimeout(resolve, 350));
    return answerFromNotes(last?.content ?? "");
  },
};
