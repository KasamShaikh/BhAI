import type { AskProvider, AskResponse, AskSource, ChatMessage } from "./types";

const MAX_HISTORY = 10;
const TIMEOUT_MS = 30_000;

function cleanSources(value: unknown): AskSource[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (s): s is AskSource =>
        !!s &&
        typeof s.title === "string" &&
        typeof s.href === "string" &&
        /^https:\/\//i.test(s.href),
    )
    .slice(0, 5);
}

/**
 * Calls a backend you host, for example an Azure Function or a Static Web Apps
 * API in front of Azure OpenAI. The browser never holds a model API key; that key
 * lives in the backend, which should also enforce rate limits and CORS.
 *
 * Request:  POST { "messages": [{ "role": "user" | "assistant", "content": string }] }
 * Response: { "answer": string, "sources"?: [{ "title": string, "href": "https://..." }] }
 */
export function createRemoteProvider(endpoint: string): AskProvider {
  return {
    mode: "live",
    async ask(history: ChatMessage[], signal?: AbortSignal): Promise<AskResponse> {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
      signal?.addEventListener("abort", () => controller.abort());

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history.slice(-MAX_HISTORY) }),
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`Ask Bhai service returned ${res.status}`);

        const data: unknown = await res.json();
        const answer =
          data && typeof data === "object" && "answer" in data
            ? (data as { answer: unknown }).answer
            : undefined;
        if (typeof answer !== "string" || !answer.trim()) {
          throw new Error("Ask Bhai service returned an unexpected response");
        }
        return {
          answer,
          sources: cleanSources((data as { sources?: unknown }).sources),
        };
      } finally {
        clearTimeout(timer);
      }
    },
  };
}
