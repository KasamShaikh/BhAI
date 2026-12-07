import { demoProvider } from "./demoProvider";
import { createRemoteProvider } from "./remoteProvider";
import type { AskProvider } from "./types";

// Set NEXT_PUBLIC_ASK_BHAI_ENDPOINT at build time to switch from demo to live.
// It is a public URL, never a secret. Keep API keys inside the backend it points to.
const endpoint = (process.env.NEXT_PUBLIC_ASK_BHAI_ENDPOINT ?? "").trim();

export const askProvider: AskProvider = endpoint
  ? createRemoteProvider(endpoint)
  : demoProvider;

export const suggestedQuestions = [
  "What is the difference between AI and machine learning?",
  "What is a hallucination in AI?",
  "How do I write a better prompt?",
  "What is RAG and when should I use it?",
  "What is an AI agent?",
  "Where should I start learning AI?",
];

export type { AskProvider, AskResponse, AskSource, ChatMessage } from "./types";
