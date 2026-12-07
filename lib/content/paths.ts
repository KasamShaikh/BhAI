import type { Level, Resource } from "./types";

export type PathStep = {
  title: string;
  description: string;
  /** Internal destinations; resolved to /learn/<slug>/ and /build/<slug>/ */
  topic?: string;
  project?: string;
  resource?: Resource;
};

export type LearningPath = {
  slug: string;
  title: string;
  icon: string;
  level: Level;
  tagline: string;
  forWho: string;
  prerequisites: string[];
  objectives: string[];
  steps: PathStep[];
  exercises: string[];
  resources: Resource[];
};

export const paths: LearningPath[] = [
  {
    slug: "ai-beginner",
    title: "AI Beginner",
    icon: "Compass",
    level: "Beginner",
    tagline: "Build a solid mental model of AI, with no code required.",
    forWho:
      "Anyone curious about AI: students, professionals changing roles, managers and business users who want to understand it before using it.",
    prerequisites: ["None. Curiosity is enough."],
    objectives: [
      "Explain AI, machine learning and deep learning in your own words",
      "Describe what AI is good at and where it fails",
      "Name the main risks and how to use AI responsibly",
    ],
    steps: [
      {
        title: "Understand the landscape",
        description: "Start with what AI is and how machines learn from examples.",
        topic: "ai-fundamentals",
      },
      {
        title: "Meet generative AI",
        description: "See how tools that write and draw actually work.",
        topic: "generative-ai",
      },
      {
        title: "Learn to use it safely",
        description: "Fairness, privacy and checking AI's work.",
        topic: "responsible-ai",
      },
      {
        title: "Go deeper with a free course",
        description: "Pick up the structured curriculum when you want more depth.",
        resource: {
          title: "AI for Beginners",
          url: "https://github.com/microsoft/AI-For-Beginners",
          source: "Microsoft, GitHub",
        },
      },
    ],
    exercises: [
      "Write a one-paragraph explanation of AI for a friend, then ask Bhai to critique it.",
      "Test an AI assistant with five questions you already know the answers to.",
    ],
    resources: [
      {
        title: "Get started with AI on Azure",
        url: "https://learn.microsoft.com/training/paths/get-started-with-artificial-intelligence-on-azure/",
        source: "Microsoft Learn",
      },
    ],
  },
  {
    slug: "generative-ai-explorer",
    title: "Generative AI Explorer",
    icon: "Sparkles",
    level: "Beginner",
    tagline: "Learn how modern AI assistants work and use them with confidence.",
    forWho:
      "People who already use chat assistants and want to understand what is happening under the hood.",
    prerequisites: ["Have tried at least one AI assistant"],
    objectives: [
      "Explain tokens, context windows and hallucinations",
      "Choose between common approaches: prompting, RAG and fine-tuning",
      "Spot tasks where generative AI helps and where it does not",
    ],
    steps: [
      {
        title: "Generative AI in plain language",
        description: "What it generates, and why it can sound right while being wrong.",
        topic: "generative-ai",
      },
      {
        title: "Inside a language model",
        description: "Tokens, context, temperature and embeddings.",
        topic: "large-language-models",
      },
      {
        title: "Ask better questions",
        description: "Reusable prompting patterns.",
        topic: "prompt-engineering",
      },
      {
        title: "Try it in code",
        description: "Build a very small helper app.",
        project: "first-ai-app",
      },
    ],
    exercises: [
      "Take one task you do weekly and write a prompt template for it.",
      "Find a hallucination on purpose and note how you could have detected it.",
    ],
    resources: [
      {
        title: "Generative AI for Beginners",
        url: "https://github.com/microsoft/generative-ai-for-beginners",
        source: "Microsoft, GitHub",
      },
    ],
  },
  {
    slug: "prompt-engineering-practitioner",
    title: "Prompt Engineering Practitioner",
    icon: "PenLine",
    level: "Intermediate",
    tagline: "Move from trial and error to prompts you can test and reuse.",
    forWho:
      "Professionals who use AI daily and developers who put prompts inside applications.",
    prerequisites: [
      "Comfortable using an AI assistant",
      "Basic understanding of large language models",
    ],
    objectives: [
      "Structure prompts with role, task, context and format",
      "Use examples and step-by-step instructions effectively",
      "Test prompts against a small set of real cases",
    ],
    steps: [
      {
        title: "Know the model you are prompting",
        description: "A quick refresher on tokens and context limits.",
        topic: "large-language-models",
      },
      {
        title: "Core prompting techniques",
        description: "Structure, examples, steps and boundaries.",
        topic: "prompt-engineering",
      },
      {
        title: "Read the technique catalogue",
        description: "A broader collection of techniques with examples.",
        resource: {
          title: "Prompt Engineering Guide",
          url: "https://www.promptingguide.ai/",
          source: "DAIR.AI",
        },
      },
      {
        title: "Put a prompt into an app",
        description: "See how a prompt template behaves with real user input.",
        project: "first-ai-app",
      },
    ],
    exercises: [
      "Create five test inputs for a prompt and record the output of each version you try.",
      "Rewrite a long prompt to be half as long without losing quality.",
    ],
    resources: [
      {
        title: "Prompt engineering techniques",
        url: "https://learn.microsoft.com/azure/ai-foundry/openai/concepts/prompt-engineering",
        source: "Microsoft Learn",
      },
    ],
  },
  {
    slug: "ai-agent-builder",
    title: "AI Agent Builder",
    icon: "Bot",
    level: "Intermediate",
    tagline: "Learn to build assistants that use tools and take safe actions.",
    forWho:
      "Developers and technical builders ready to go beyond chat and connect models to tools and systems.",
    prerequisites: [
      "Basic programming in Python or JavaScript",
      "Familiarity with prompting and LLM basics",
    ],
    objectives: [
      "Explain the agent loop and when an agent is the right choice",
      "Design clear tools with safe permissions",
      "Add logging, step limits and human approval",
    ],
    steps: [
      {
        title: "Prompting foundations",
        description: "Agents are only as good as their instructions.",
        topic: "prompt-engineering",
      },
      {
        title: "Understand agents",
        description: "The loop, tools, memory and oversight.",
        topic: "ai-agents",
      },
      {
        title: "Follow a structured course",
        description: "Lessons that cover agent design patterns.",
        resource: {
          title: "AI Agents for Beginners",
          url: "https://github.com/microsoft/ai-agents-for-beginners",
          source: "Microsoft, GitHub",
        },
      },
      {
        title: "Build a tool-using agent",
        description: "Create a small agent with two tools.",
        project: "ai-agent",
      },
    ],
    exercises: [
      "Write tool descriptions and ask a colleague which tool they would pick for five sample questions.",
      "List the three worst things your agent could do and the control that prevents each one.",
    ],
    resources: [
      {
        title: "Azure AI Foundry Agent Service overview",
        url: "https://learn.microsoft.com/azure/ai-foundry/agents/overview",
        source: "Microsoft Learn",
      },
    ],
  },
  {
    slug: "rag-developer",
    title: "RAG Developer",
    icon: "Database",
    level: "Intermediate",
    tagline: "Build assistants that answer from your own documents, with sources.",
    forWho:
      "Developers and solution builders who need AI to work with company or personal knowledge.",
    prerequisites: [
      "Basic programming",
      "Understanding of LLMs, tokens and embeddings",
    ],
    objectives: [
      "Explain how retrieval, chunking and embeddings fit together",
      "Build a basic RAG application",
      "Evaluate retrieval quality separately from answer quality",
    ],
    steps: [
      {
        title: "Language model essentials",
        description: "Context windows and embeddings.",
        topic: "large-language-models",
      },
      {
        title: "The RAG pattern",
        description: "Retrieve, ground, generate, cite.",
        topic: "rag",
      },
      {
        title: "Build it",
        description: "Index documents and answer questions with sources.",
        project: "rag-app",
      },
      {
        title: "Read the reference guide",
        description: "A practical overview of RAG on Azure AI Search.",
        resource: {
          title: "Retrieval augmented generation in Azure AI Search",
          url: "https://learn.microsoft.com/azure/search/retrieval-augmented-generation-overview",
          source: "Microsoft Learn",
        },
      },
    ],
    exercises: [
      "Create a 10-question test set and measure how many answers cite the right passage.",
      "Compare two chunk sizes and explain the difference.",
    ],
    resources: [
      {
        title: "Quickstart: generative search (RAG)",
        url: "https://learn.microsoft.com/azure/search/search-get-started-rag",
        source: "Microsoft Learn",
      },
    ],
  },
  {
    slug: "enterprise-ai-architect",
    title: "Enterprise AI Architect",
    icon: "Building2",
    level: "Advanced",
    tagline: "Design AI solutions that are secure, governed and ready for production.",
    forWho:
      "Solution architects, technical leads and decision makers responsible for AI in organisations.",
    prerequisites: [
      "Cloud architecture fundamentals",
      "Working knowledge of LLMs and RAG",
    ],
    objectives: [
      "Frame AI initiatives around business outcomes",
      "Design for identity, data protection, evaluation and operations",
      "Apply responsible AI practices throughout the lifecycle",
    ],
    steps: [
      {
        title: "Patterns for grounded answers",
        description: "RAG is the backbone of many enterprise assistants.",
        topic: "rag",
      },
      {
        title: "From pilot to production",
        description: "Security, evaluation, cost and operations.",
        topic: "enterprise-ai",
      },
      {
        title: "Responsible AI by design",
        description: "Fairness, safety, privacy and accountability.",
        topic: "responsible-ai",
      },
      {
        title: "Study reference architectures",
        description: "Patterns and guidance for AI workloads on Azure.",
        resource: {
          title: "Azure Architecture Center: AI and machine learning",
          url: "https://learn.microsoft.com/azure/architecture/ai-ml/",
          source: "Microsoft Learn",
        },
      },
      {
        title: "Produce a blueprint",
        description: "Design a secure internal assistant on paper.",
        project: "enterprise-ai-solution",
      },
    ],
    exercises: [
      "Present your blueprint to a colleague and list the three hardest questions they asked.",
      "Draft the evaluation plan you would require before launch.",
    ],
    resources: [
      {
        title: "Cloud Adoption Framework: AI scenario",
        url: "https://learn.microsoft.com/azure/cloud-adoption-framework/scenarios/ai/",
        source: "Microsoft Learn",
      },
      {
        title: "AI Risk Management Framework",
        url: "https://www.nist.gov/itl/ai-risk-management-framework",
        source: "NIST",
      },
    ],
  },
];

export const getPath = (slug: string) => paths.find((p) => p.slug === slug);
