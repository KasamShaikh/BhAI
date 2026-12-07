import type { Resource } from "./types";

export const recommendedResources: Resource[] = [
  {
    title: "AI for Beginners",
    url: "https://github.com/microsoft/AI-For-Beginners",
    source: "Microsoft, GitHub",
    note: "A 12-week curriculum covering classic AI and neural networks.",
  },
  {
    title: "Generative AI for Beginners",
    url: "https://github.com/microsoft/generative-ai-for-beginners",
    source: "Microsoft, GitHub",
    note: "Lessons on building generative AI applications.",
  },
  {
    title: "AI Agents for Beginners",
    url: "https://github.com/microsoft/ai-agents-for-beginners",
    source: "Microsoft, GitHub",
    note: "Introductory lessons on agent concepts and patterns.",
  },
  {
    title: "Machine Learning Crash Course",
    url: "https://developers.google.com/machine-learning/crash-course",
    source: "Google for Developers",
    note: "A practical introduction to machine learning.",
  },
  {
    title: "Hugging Face Learn",
    url: "https://huggingface.co/learn",
    source: "Hugging Face",
    note: "Free courses on LLMs, agents and more.",
  },
  {
    title: "Prompt Engineering Guide",
    url: "https://www.promptingguide.ai/",
    source: "DAIR.AI",
    note: "A broad catalogue of prompting techniques.",
  },
  {
    title: "Azure AI Foundry documentation",
    url: "https://learn.microsoft.com/azure/ai-foundry/",
    source: "Microsoft Learn",
    note: "Build, evaluate and deploy AI apps and agents on Azure.",
  },
  {
    title: "AI Risk Management Framework",
    url: "https://www.nist.gov/itl/ai-risk-management-framework",
    source: "NIST",
    note: "A voluntary framework for managing AI risks.",
  },
];

export const challenges: {
  title: string;
  description: string;
  topic?: string;
  project?: string;
}[] = [
  {
    title: "The 5-question trust test",
    description:
      "Ask an AI assistant five questions you already know the answers to. Score each answer and note where it went wrong.",
    topic: "generative-ai",
  },
  {
    title: "Prompt makeover",
    description:
      "Take a vague prompt you have used and rewrite it with role, task, context and format. Compare the results side by side.",
    topic: "prompt-engineering",
  },
  {
    title: "One-hour helper",
    description:
      "Build the smallest app you can that applies a model to one task you do every week.",
    project: "first-ai-app",
  },
  {
    title: "Ground it",
    description:
      "Pick five documents, write ten questions about them and see how well a RAG setup answers them.",
    project: "rag-app",
  },
  {
    title: "Spot the risk",
    description:
      "Choose an AI feature in a product you use. List who it could harm and what safeguard you would add.",
    topic: "responsible-ai",
  },
];
