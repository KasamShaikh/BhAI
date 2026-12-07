import type { Level, Resource } from "./types";

export type Project = {
  slug: string;
  category: string;
  title: string;
  description: string;
  difficulty: Level;
  technologies: string[];
  outcome: string;
  /** Only "outline" exists today; a full tutorial flips this to "tutorial". */
  status: "outline" | "tutorial";
  overview: string;
  prerequisites: string[];
  steps: { title: string; detail: string }[];
  stretch: string[];
  resources: Resource[];
  relatedTopics: string[];
};

export const projects: Project[] = [
  {
    slug: "first-ai-app",
    category: "Build your first AI application",
    title: "A small AI helper app",
    description:
      "Turn one everyday task, like rewriting rough notes into a clean summary, into a tiny web app powered by a language model.",
    difficulty: "Beginner",
    technologies: ["Any LLM API", "Python or JavaScript", "Simple web page"],
    outcome:
      "You will understand how an app sends a prompt to a model and shows the response.",
    status: "outline",
    overview:
      "The goal is the smallest useful app: one text box, one button and one model call. Keeping it tiny lets you focus on the core loop of every AI app: collect input, build a prompt, call a model, handle the result.",
    prerequisites: [
      "Comfort running a script or editing a web page",
      "An account with a model provider (keep your API key server-side)",
    ],
    steps: [
      {
        title: "Pick one narrow task",
        detail:
          "Choose something you do often, such as summarising notes or drafting a polite reply. Write three sample inputs and the output you would be happy with.",
      },
      {
        title: "Write the prompt as a template",
        detail:
          "Use role, task, context and format. Keep a [placeholder] where the user input goes.",
      },
      {
        title: "Call the model from a backend",
        detail:
          "Make the API call from a small server or serverless function so the key never reaches the browser.",
      },
      {
        title: "Show the result and handle errors",
        detail:
          "Display a loading state, the answer, and a friendly message if the call fails or times out.",
      },
      {
        title: "Test with your three samples",
        detail:
          "Check outputs against what you wrote down in step one and adjust the prompt.",
      },
    ],
    stretch: [
      "Add a tone selector",
      "Let users copy the result",
      "Log which prompt version produced each answer",
    ],
    resources: [
      {
        title: "Quickstart: get started with the Azure AI Foundry SDK",
        url: "https://learn.microsoft.com/azure/ai-foundry/quickstarts/get-started-code",
        source: "Microsoft Learn",
      },
      {
        title: "Generative AI for Beginners",
        url: "https://github.com/microsoft/generative-ai-for-beginners",
        source: "Microsoft, GitHub",
      },
    ],
    relatedTopics: ["generative-ai", "prompt-engineering"],
  },
  {
    slug: "ai-agent",
    category: "Create an AI agent",
    title: "A tool-using research agent",
    description:
      "Give a model two or three tools, such as search and a calculator, and let it plan the steps to answer a question.",
    difficulty: "Intermediate",
    technologies: ["Python", "LLM with tool calling", "An agent framework"],
    outcome:
      "You will understand the agent loop, tool design and where to add human approval.",
    status: "outline",
    overview:
      "This project introduces the think, act, observe loop. You will define tools with clear descriptions, let the model choose between them, and add guardrails so it cannot do anything you did not intend.",
    prerequisites: [
      "Basic Python",
      "Completed 'A small AI helper app' or similar",
      "Read the AI agents topic",
    ],
    steps: [
      {
        title: "Define the goal and limits",
        detail:
          "Write what the agent should do, what it must never do, and when it should stop and ask a person.",
      },
      {
        title: "Create two simple tools",
        detail:
          "For example a function that searches a small set of documents and one that does arithmetic. Describe each tool precisely.",
      },
      {
        title: "Run the agent loop",
        detail:
          "Let the model choose a tool, run it, feed back the result, and repeat until it answers or hits a step limit.",
      },
      {
        title: "Add logging and a step limit",
        detail:
          "Record every tool call so you can see what happened, and cap the number of steps.",
      },
      {
        title: "Test with tricky questions",
        detail:
          "Try questions that need no tool, one tool, and ones that cannot be answered. Check behaviour in each case.",
      },
    ],
    stretch: [
      "Require approval before a tool with side effects runs",
      "Compare a single agent with a two-agent hand-off",
    ],
    resources: [
      {
        title: "AI Agents for Beginners",
        url: "https://github.com/microsoft/ai-agents-for-beginners",
        source: "Microsoft, GitHub",
      },
      {
        title: "Azure AI Foundry Agent Service overview",
        url: "https://learn.microsoft.com/azure/ai-foundry/agents/overview",
        source: "Microsoft Learn",
      },
    ],
    relatedTopics: ["ai-agents", "prompt-engineering"],
  },
  {
    slug: "rag-app",
    category: "Build a RAG application",
    title: "Ask your own documents",
    description:
      "Index a small set of documents and build an assistant that answers questions from them and shows its sources.",
    difficulty: "Intermediate",
    technologies: ["Azure AI Search", "Embeddings", "LLM API", "Python or JavaScript"],
    outcome:
      "You will understand chunking, retrieval, grounding and how to check answer quality.",
    status: "outline",
    overview:
      "A hands-on tour of the most common business AI pattern. You will prepare documents, search them, pass the best passages to a model and measure whether the answers are actually grounded.",
    prerequisites: [
      "Read the RAG topic",
      "A small set of non-sensitive documents (PDFs or Markdown)",
      "An Azure subscription or another vector-capable search service",
    ],
    steps: [
      {
        title: "Collect documents and write test questions",
        detail:
          "Pick 5 to 20 documents and write 10 questions, with the passage that answers each one.",
      },
      {
        title: "Chunk and index",
        detail:
          "Split documents into sensible chunks, create embeddings and load them into a search index.",
      },
      {
        title: "Retrieve",
        detail:
          "Run a hybrid (keyword + vector) query and look at which passages come back for each test question.",
      },
      {
        title: "Generate a grounded answer",
        detail:
          "Prompt the model to answer only from the retrieved passages, cite them, and admit when the answer is missing.",
      },
      {
        title: "Evaluate",
        detail:
          "Score retrieval and answers separately against your test questions, then adjust chunking and prompts.",
      },
    ],
    stretch: [
      "Add document-level permissions",
      "Show source snippets next to the answer",
      "Re-rank retrieved results",
    ],
    resources: [
      {
        title: "Retrieval augmented generation in Azure AI Search",
        url: "https://learn.microsoft.com/azure/search/retrieval-augmented-generation-overview",
        source: "Microsoft Learn",
      },
      {
        title: "Quickstart: generative search (RAG)",
        url: "https://learn.microsoft.com/azure/search/search-get-started-rag",
        source: "Microsoft Learn",
      },
    ],
    relatedTopics: ["rag", "large-language-models"],
  },
  {
    slug: "ai-automation",
    category: "Explore AI automation",
    title: "Automate a routine workflow",
    description:
      "Add an AI step to a no-code or low-code workflow, for example classifying incoming messages and routing them.",
    difficulty: "Beginner",
    technologies: ["Power Automate or Logic Apps", "LLM step", "Email or Teams"],
    outcome:
      "You will understand where AI fits inside a business process and where people should stay involved.",
    status: "outline",
    overview:
      "Most real-world AI value comes from fitting into existing workflows. This project adds a single AI step, classify, summarise or extract, to a process you already know and keeps a person in charge of the final action.",
    prerequisites: [
      "Access to a workflow tool such as Power Automate or Azure Logic Apps",
      "One repetitive process you can describe in five steps",
    ],
    steps: [
      {
        title: "Map the current process",
        detail:
          "Write each manual step and mark which ones involve reading or writing text.",
      },
      {
        title: "Choose one AI step",
        detail:
          "For example: classify the message, extract fields, or draft a reply.",
      },
      {
        title: "Build the workflow",
        detail:
          "Trigger on a new item, call the model with a clear prompt, and write the result to a list or message.",
      },
      {
        title: "Add a human check",
        detail:
          "Send the AI's output for approval before anything customer-facing happens.",
      },
      {
        title: "Measure time saved and errors",
        detail:
          "Compare with the manual process over a week and refine.",
      },
    ],
    stretch: [
      "Route low-confidence items to a person",
      "Track how often people edit the AI draft",
    ],
    resources: [
      {
        title: "Power Automate documentation",
        url: "https://learn.microsoft.com/power-automate/",
        source: "Microsoft Learn",
      },
      {
        title: "Azure Logic Apps documentation",
        url: "https://learn.microsoft.com/azure/logic-apps/",
        source: "Microsoft Learn",
      },
    ],
    relatedTopics: ["generative-ai", "responsible-ai"],
  },
  {
    slug: "enterprise-ai-solution",
    category: "Build enterprise AI solutions",
    title: "Blueprint for a secure internal assistant",
    description:
      "Design the architecture, access controls, evaluation plan and operating model for an AI assistant in a real organisation.",
    difficulty: "Advanced",
    technologies: ["Azure AI Foundry", "Azure AI Search", "Entra ID", "Monitoring"],
    outcome:
      "You will be able to explain how to take an AI pilot to production safely.",
    status: "outline",
    overview:
      "This is a design exercise before it is a coding project. You will produce an architecture sketch, a risk list and an evaluation plan for an assistant that works over internal documents.",
    prerequisites: [
      "Understanding of RAG",
      "Familiarity with cloud basics: identity, networking, monitoring",
    ],
    steps: [
      {
        title: "Define users, data and outcomes",
        detail:
          "Who will use it, which data it may see, and what result counts as success.",
      },
      {
        title: "Sketch the architecture",
        detail:
          "Show the user interface, identity, retrieval, model, logging and where data is stored.",
      },
      {
        title: "List risks and controls",
        detail:
          "Cover data leakage, harmful content, incorrect answers, cost overruns and model changes.",
      },
      {
        title: "Plan evaluation and monitoring",
        detail:
          "Create a test set, pick quality, safety and cost metrics, and decide what triggers a rollback.",
      },
      {
        title: "Define ownership and rollout",
        detail:
          "Name the owner, the approval process for changes, and a staged rollout with user training.",
      },
    ],
    stretch: [
      "Cost model for 100, 1,000 and 10,000 users",
      "Disaster recovery and model fallback plan",
    ],
    resources: [
      {
        title: "Azure Architecture Center: AI and machine learning",
        url: "https://learn.microsoft.com/azure/architecture/ai-ml/",
        source: "Microsoft Learn",
      },
      {
        title: "Azure Well-Architected Framework: AI workloads",
        url: "https://learn.microsoft.com/azure/well-architected/ai/",
        source: "Microsoft Learn",
      },
    ],
    relatedTopics: ["enterprise-ai", "responsible-ai", "rag"],
  },
  {
    slug: "foundry-azure-ai",
    category: "Experiment with Microsoft Foundry and Azure AI",
    title: "Explore models in Microsoft Foundry",
    description:
      "Compare a few models in the Foundry playground, try a prompt, then call the same model from code.",
    difficulty: "Beginner",
    technologies: ["Microsoft Foundry", "Azure AI model catalog", "Python SDK"],
    outcome:
      "You will know how to pick a model, test it, and move from a playground to code.",
    status: "outline",
    overview:
      "Microsoft Foundry is Azure's platform for building AI applications and agents. This guided exploration walks you from the portal to your first SDK call so you can see how experimentation turns into code.",
    prerequisites: [
      "An Azure account",
      "Basic Python or willingness to copy and run a short script",
    ],
    steps: [
      {
        title: "Create a project",
        detail:
          "Set up a Foundry project following the current quickstart. Portal screens change over time, so rely on the official guide.",
      },
      {
        title: "Deploy a model",
        detail:
          "Choose a model from the catalog and deploy it. Note the cost and rate limit information.",
      },
      {
        title: "Test in the playground",
        detail:
          "Try your best prompt from the Prompt engineering topic and compare it with a second model.",
      },
      {
        title: "Call it from code",
        detail:
          "Use the SDK quickstart to send the same prompt from a script and compare the results.",
      },
      {
        title: "Clean up",
        detail:
          "Delete resources you no longer need to avoid unexpected charges.",
      },
    ],
    stretch: [
      "Add content filtering settings and observe the effect",
      "Try the Agent Service with one tool",
    ],
    resources: [
      {
        title: "What is Azure AI Foundry?",
        url: "https://learn.microsoft.com/azure/ai-foundry/what-is-azure-ai-foundry",
        source: "Microsoft Learn",
      },
      {
        title: "Quickstart: get started with the SDK",
        url: "https://learn.microsoft.com/azure/ai-foundry/quickstarts/get-started-code",
        source: "Microsoft Learn",
      },
      {
        title: "Azure AI developer hub",
        url: "https://learn.microsoft.com/azure/developer/ai/",
        source: "Microsoft Learn",
      },
    ],
    relatedTopics: ["large-language-models", "enterprise-ai"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
