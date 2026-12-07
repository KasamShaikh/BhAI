import { topics } from "@/lib/content/topics";
import type { AskSource } from "./types";

export type KnowledgeEntry = {
  keywords: string[];
  answer: string;
  example?: string;
  sources: AskSource[];
};

const topicSource = (slug: string): AskSource => {
  const t = topics.find((x) => x.slug === slug);
  return { title: t ? t.title : slug, href: `/learn/${slug}/` };
};

// Short, original explanations for common beginner questions.
const faq: KnowledgeEntry[] = [
  {
    keywords: ["hallucination", "hallucinate", "makes things up", "made up", "wrong answer", "confidently wrong"],
    answer:
      "A hallucination is when an AI gives an answer that sounds confident and fluent but is false or invented. It happens because the model generates likely-sounding text rather than looking facts up. Reduce the risk by giving it source material (RAG), asking it to say when it is unsure, and checking anything important.",
    example:
      "A model may cite a research paper that does not exist. The title looks plausible, but a quick search shows it is made up.",
    sources: [topicSource("generative-ai"), topicSource("rag")],
  },
  {
    keywords: ["token", "tokens", "what is a token"],
    answer:
      "A token is a chunk of text that a language model reads and writes, often a short word or part of a longer word. Limits, speed and pricing are usually measured in tokens, and a rough rule of thumb is that 100 tokens is about 75 English words.",
    example: "The word 'unbelievable' might be split into 'un', 'believ' and 'able'.",
    sources: [topicSource("large-language-models")],
  },
  {
    keywords: ["context window", "context length", "forgot", "forgets", "memory limit", "long conversation"],
    answer:
      "The context window is the amount of text a model can consider at once: your prompt, any pasted documents and its own reply. If a conversation grows beyond it, the earliest parts fall out of view and the model cannot use them.",
    example:
      "If you paste a 300-page report into a model with a small context window, it can only read part of it.",
    sources: [topicSource("large-language-models")],
  },
  {
    keywords: ["fine-tuning vs rag", "rag vs fine", "rag or fine", "fine-tuning or rag", "difference between rag", "should i fine-tune", "should i fine tune"],
    answer:
      "Use RAG when the model needs access to specific or changing knowledge, such as your documents. Use fine-tuning when you want to change how the model behaves, for example a consistent style or format. Most teams start with prompting and RAG because they are faster and cheaper to change.",
    example:
      "Answering from this month's price list is a RAG job. Making every reply follow your brand voice might justify fine-tuning.",
    sources: [topicSource("rag"), topicSource("large-language-models")],
  },
  {
    keywords: ["where do i start", "where should i start", "where to start", "where to begin", "start learning", "how do i start", "get started", "getting started", "new to ai", "learn ai", "roadmap", "beginner"],
    answer:
      "Start with AI fundamentals, then generative AI, then responsible AI. That gives you a mental model, a feel for modern tools and the habits to use them safely. After that, choose a learning path that matches your goal.",
    example:
      "If you want to build, continue to prompt engineering and try the 'small AI helper app' project.",
    sources: [
      { title: "AI Beginner learning path", href: "/paths/ai-beginner/" },
      topicSource("ai-fundamentals"),
      topicSource("generative-ai"),
    ],
  },
  {
    keywords: ["confidential", "sensitive data", "company data", "safe to paste", "is it safe", "data privacy", "paste my data", "customer data"],
    answer:
      "Be careful. Only share information with an AI tool that your organisation has approved for that kind of data, and read how the service handles prompts and stores data. When unsure, remove names, numbers and anything confidential before you paste.",
    sources: [topicSource("responsible-ai"), topicSource("enterprise-ai")],
  },
  {
    keywords: ["embedding", "embeddings", "vector", "semantic search"],
    answer:
      "An embedding is a list of numbers that represents the meaning of a piece of text, image or other data. Items with similar meaning get similar numbers, so you can search by meaning instead of exact words. Embeddings are the engine behind semantic search and RAG.",
    example:
      "A search for 'cheap places to eat' can find a page about 'budget restaurants' even though the words differ.",
    sources: [topicSource("large-language-models"), topicSource("rag")],
  },
  {
    keywords: ["chatbot vs agent", "agent vs chatbot", "difference between agent", "chatbot and agent"],
    answer:
      "A chatbot mainly answers in conversation. An agent can also plan, call tools such as search or APIs, look at the results and take further steps toward a goal. That extra power needs extra care: limit permissions and add approval for risky actions.",
    sources: [topicSource("ai-agents")],
  },
];

// Every topic also becomes an answerable entry.
const fromTopics: KnowledgeEntry[] = topics.map((t) => ({
  keywords: t.keywords,
  answer: t.quickAnswer,
  example: t.example.body,
  sources: [topicSource(t.slug), ...t.next.slice(0, 1).map(topicSource)],
}));

export const knowledge: KnowledgeEntry[] = [...faq, ...fromTopics];
