export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export type AskSource = {
  title: string;
  /** Internal sources use a site path such as /learn/rag/, external ones a full https URL. */
  href: string;
};

export type AskResponse = {
  answer: string;
  sources?: AskSource[];
};

/**
 * Anything that can answer a question. The chat UI only depends on this
 * interface, so swapping the demo for a real AI service changes no UI code.
 */
export interface AskProvider {
  /** "demo" = built-in notes, "live" = a configured AI service. */
  readonly mode: "demo" | "live";
  ask(history: ChatMessage[], signal?: AbortSignal): Promise<AskResponse>;
}
