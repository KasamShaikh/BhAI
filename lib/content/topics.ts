import type { Level, Resource } from "./types";

export type Topic = {
  slug: string;
  title: string;
  /** Lucide icon name, resolved in components/icons.ts */
  icon: string;
  level: Level;
  summary: string;
  /** Short, plain-language answer reused by the Ask Bhai demo. */
  quickAnswer: string;
  /** Words and phrases the Ask Bhai demo uses to match questions. */
  keywords: string[];
  intro: string[];
  keyIdeas: { title: string; body: string }[];
  example: { title: string; body: string };
  misconceptions: { myth: string; reality: string }[];
  tryIt: string[];
  resources: Resource[];
  next: string[];
  askPrompts: string[];
};

export const topics: Topic[] = [
  {
    slug: "ai-fundamentals",
    title: "AI fundamentals",
    icon: "Lightbulb",
    level: "Beginner",
    summary:
      "What AI actually is, how it differs from machine learning, and where it already shows up in your day.",
    quickAnswer:
      "Artificial intelligence is software that performs tasks we usually associate with human thinking, such as recognising patterns, understanding language or making predictions. Most modern AI is machine learning: instead of writing rules by hand, we show a system many examples and let it learn the patterns.",
    keywords: [
      "what is ai",
      "artificial intelligence",
      "machine learning",
      "deep learning",
      "neural network",
      "ml",
      "ai vs",
      "difference between ai",
      "start with ai",
      "beginner",
    ],
    intro: [
      "Artificial intelligence (AI) is a broad label for software that does tasks that normally need human judgement: recognising a face in a photo, translating a sentence, recommending a film, or spotting a suspicious payment.",
      "You do not need to be a mathematician to use AI well. You do need a clear mental model of what it can do, what it cannot, and why it sometimes gets things wrong.",
    ],
    keyIdeas: [
      {
        title: "AI, machine learning and deep learning are nested",
        body: "AI is the big umbrella. Machine learning (ML) is the part of AI where systems learn patterns from data. Deep learning is a kind of ML that uses large neural networks and powers most of today's headline results.",
      },
      {
        title: "Learning from examples, not rules",
        body: "Traditional software follows rules a developer writes. An ML system is trained on examples (data) and adjusts itself until it makes good predictions. Better, more representative data usually matters more than a cleverer algorithm.",
      },
      {
        title: "Training and inference are different phases",
        body: "Training is the expensive step where the model learns. Inference is when you use the trained model to get an answer. Most of us only ever do inference.",
      },
      {
        title: "AI makes predictions, not guarantees",
        body: "Models output the most likely answer given what they learned. That is powerful, but it means they can be confidently wrong, especially on situations unlike their training data.",
      },
    ],
    example: {
      title: "Spam filter",
      body: "Instead of writing thousands of rules about spammy words, an email provider trains a model on millions of emails labelled spam or not spam. The model learns patterns, including ones nobody thought to write down, and scores each new email.",
    },
    misconceptions: [
      {
        myth: "AI understands things the way people do.",
        reality:
          "Models find statistical patterns. They can look like understanding, but they have no lived experience or common sense unless it is reflected in their data.",
      },
      {
        myth: "More data always means a better model.",
        reality:
          "Quality and relevance matter. Biased, outdated or noisy data produces biased, outdated or noisy results.",
      },
    ],
    tryIt: [
      "List three apps you used today and guess where AI might be working behind the scenes.",
      "Imagine teaching a model to tell apples from pears. What examples would you need to show it?",
      "Write down one task at work that is repetitive and pattern-based. Could examples teach a system to do it?",
    ],
    resources: [
      {
        title: "AI for Beginners (12-week curriculum)",
        url: "https://github.com/microsoft/AI-For-Beginners",
        source: "Microsoft, GitHub",
      },
      {
        title: "Machine Learning Crash Course",
        url: "https://developers.google.com/machine-learning/crash-course",
        source: "Google for Developers",
      },
      {
        title: "Get started with AI on Azure (learning path)",
        url: "https://learn.microsoft.com/training/paths/get-started-with-artificial-intelligence-on-azure/",
        source: "Microsoft Learn",
      },
    ],
    next: ["generative-ai", "responsible-ai"],
    askPrompts: [
      "What is the difference between AI and machine learning?",
      "Where is AI already part of my daily life?",
    ],
  },
  {
    slug: "generative-ai",
    title: "Generative AI",
    icon: "Sparkles",
    level: "Beginner",
    summary:
      "How AI that creates text, images, code and audio works, and what it is genuinely good and bad at.",
    quickAnswer:
      "Generative AI is AI that creates new content, such as text, images, code or audio, rather than only classifying or predicting. It learns patterns from huge amounts of existing content and then generates new content that follows those patterns, in response to a prompt.",
    keywords: [
      "generative ai",
      "genai",
      "gen ai",
      "generate",
      "chatgpt",
      "copilot",
      "image generation",
      "diffusion",
      "foundation model",
      "hallucination",
      "hallucinate",
    ],
    intro: [
      "Generative AI (GenAI) creates new content: a draft email, a block of code, an illustration, a summary of a long report. You describe what you want in everyday language, called a prompt, and the model responds.",
      "It feels magical, but it is useful to know the mechanics. That helps you trust it where it is strong and double-check it where it is weak.",
    ],
    keyIdeas: [
      {
        title: "Foundation models",
        body: "A foundation model is a large model trained on broad data that can be adapted to many tasks. Large language models for text and diffusion models for images are common examples.",
      },
      {
        title: "Generating means predicting what comes next",
        body: "A text model builds an answer one small piece at a time, picking likely continuations. That is why the output is fluent, and also why it can be fluent but wrong.",
      },
      {
        title: "Hallucination",
        body: "A hallucination is output that sounds plausible but is false or invented, such as a citation that does not exist. It is a built-in limitation, not a rare bug. Check important facts.",
      },
      {
        title: "Good at drafting, summarising, transforming",
        body: "GenAI shines when you want a first draft, a summary, a rewrite in a different tone, a translation, or code scaffolding that you will review.",
      },
    ],
    example: {
      title: "Meeting notes to action list",
      body: "Paste rough meeting notes and ask for a list of decisions, owners and deadlines. The model restructures what you gave it. You still verify names and dates before sharing.",
    },
    misconceptions: [
      {
        myth: "If it sounds confident, it is correct.",
        reality:
          "Fluency is not accuracy. Treat output as a draft from a fast, well-read assistant that sometimes makes things up.",
      },
      {
        myth: "Generative AI looks things up on the internet.",
        reality:
          "By default a model answers from patterns learned in training. Search or retrieval has to be added on purpose (see RAG).",
      },
    ],
    tryIt: [
      "Ask an assistant to explain a topic you know well and mark what is right and wrong. This calibrates your trust.",
      "Give the same task twice with different wording and compare the results.",
      "Ask for a summary of a short article you paste in, then check it against the original.",
    ],
    resources: [
      {
        title: "Generative AI for Beginners",
        url: "https://github.com/microsoft/generative-ai-for-beginners",
        source: "Microsoft, GitHub",
      },
      {
        title: "Azure OpenAI overview",
        url: "https://learn.microsoft.com/azure/ai-foundry/openai/overview",
        source: "Microsoft Learn",
      },
      {
        title: "Hugging Face Learn",
        url: "https://huggingface.co/learn",
        source: "Hugging Face",
      },
    ],
    next: ["large-language-models", "prompt-engineering"],
    askPrompts: [
      "What is a hallucination in AI?",
      "What is generative AI good at, and what should I double-check?",
    ],
  },
  {
    slug: "large-language-models",
    title: "Large language models",
    icon: "MessageSquareText",
    level: "Beginner",
    summary:
      "Tokens, context windows, temperature and why model choice matters, explained without the maths.",
    quickAnswer:
      "A large language model (LLM) is a neural network trained on vast amounts of text to predict the next token (a word or part of a word). Repeating that prediction step lets it write, summarise, translate, answer questions and write code. It only sees what fits in its context window.",
    keywords: [
      "llm",
      "large language model",
      "language model",
      "token",
      "tokens",
      "context window",
      "temperature",
      "gpt",
      "transformer",
      "fine-tuning",
      "fine tuning",
      "fine tune",
      "embedding",
      "embeddings",
    ],
    intro: [
      "A large language model (LLM) is the engine behind most chat assistants. It has read a very large amount of text and learned the patterns of language, facts and reasoning styles that appear in it.",
      "Knowing a handful of terms makes every AI tool easier to reason about.",
    ],
    keyIdeas: [
      {
        title: "Tokens",
        body: "Models read and write in tokens: chunks of text that may be a whole short word or part of a longer one. Pricing, limits and speed are all measured in tokens.",
      },
      {
        title: "Context window",
        body: "This is how much text the model can consider at once, including your prompt, any documents you paste in and its own answer. Anything outside it is invisible to the model.",
      },
      {
        title: "Temperature and sampling",
        body: "Temperature controls randomness. Low values give steadier, more repeatable answers. Higher values give more varied, creative ones.",
      },
      {
        title: "Embeddings",
        body: "An embedding turns text into a list of numbers that captures meaning, so similar ideas end up close together. Embeddings power semantic search and RAG.",
      },
      {
        title: "Prompting, RAG and fine-tuning",
        body: "To get better results you can improve the prompt, give the model relevant documents at question time (RAG), or further train it on your own examples (fine-tuning). Start with the first two.",
      },
    ],
    example: {
      title: "Why the model 'forgot' the start of the chat",
      body: "In a very long conversation the earliest messages can fall outside the context window. The model is not being careless. It genuinely cannot see them anymore, so restate key facts or start a fresh chat.",
    },
    misconceptions: [
      {
        myth: "The model remembers everything I told it before.",
        reality:
          "Unless an app adds a memory feature, each request only includes what is sent in that conversation.",
      },
      {
        myth: "Bigger models are always the right choice.",
        reality:
          "Larger models are generally more capable but slower and costlier. Many tasks work well on a smaller, faster model.",
      },
    ],
    tryIt: [
      "Paste a paragraph into a free tokenizer tool and see how it is split into tokens.",
      "Ask the same question with low and high temperature if your tool lets you set it.",
      "Compare two different models on one real task of yours and note the trade-offs.",
    ],
    resources: [
      {
        title: "Generative AI for Beginners: understanding LLMs",
        url: "https://github.com/microsoft/generative-ai-for-beginners",
        source: "Microsoft, GitHub",
      },
      {
        title: "Azure AI Foundry overview",
        url: "https://learn.microsoft.com/azure/ai-foundry/what-is-azure-ai-foundry",
        source: "Microsoft Learn",
      },
      {
        title: "Hugging Face Learn",
        url: "https://huggingface.co/learn",
        source: "Hugging Face",
      },
    ],
    next: ["prompt-engineering", "rag"],
    askPrompts: [
      "What is a token and why does it matter?",
      "What is a context window?",
    ],
  },
  {
    slug: "prompt-engineering",
    title: "Prompt engineering",
    icon: "PenLine",
    level: "Beginner",
    summary:
      "A practical way to ask AI for what you actually want, with patterns you can reuse straight away.",
    quickAnswer:
      "Prompt engineering is the practice of writing clear instructions so an AI model gives useful results. Say who the model should act as, what the task is, what context it needs, what format you want back, and show an example when the task is subtle. Then test and refine.",
    keywords: [
      "prompt",
      "prompting",
      "prompt engineering",
      "write a prompt",
      "better prompt",
      "few-shot",
      "few shot",
      "system prompt",
      "instructions",
      "chain of thought",
    ],
    intro: [
      "A prompt is simply the instruction you give a model. Small changes in how you ask can change the quality of the result a lot.",
      "Good prompting is less about secret tricks and more about being clear, specific and iterative, like briefing a capable new colleague who has no background on your project.",
    ],
    keyIdeas: [
      {
        title: "Role, task, context, format",
        body: "A dependable structure: tell the model what role to take, the task, the background it needs, and the shape of answer you want (a table, three bullets, JSON).",
      },
      {
        title: "Show examples",
        body: "Giving one to three examples of the input and the output you want (few-shot prompting) is often more effective than describing the style in words.",
      },
      {
        title: "Break big tasks into steps",
        body: "Ask for an outline first, then each section. Or ask the model to work through the problem step by step before giving the final answer.",
      },
      {
        title: "Set boundaries",
        body: "Say what to avoid and what to do when unsure, for example: 'If the answer is not in the text, say so instead of guessing.'",
      },
      {
        title: "Iterate and keep what works",
        body: "Treat the first result as a draft. Adjust one thing at a time and save prompts that work as reusable templates.",
      },
    ],
    example: {
      title: "From vague to clear",
      body: "Vague: 'Write about our product.' Clearer: 'You are a product marketer. Write a 100-word description of a note-taking app for busy students. Friendly tone. End with one call to action. Do not mention pricing.'",
    },
    misconceptions: [
      {
        myth: "There is one perfect prompt for each task.",
        reality:
          "Prompts are experiments. The best one depends on the model, your data and your goal, so test with real examples.",
      },
      {
        myth: "Longer prompts are always better.",
        reality:
          "Be specific, not wordy. Extra, conflicting instructions can confuse the model.",
      },
    ],
    tryIt: [
      "Rewrite a vague request you made recently using role, task, context and format.",
      "Add two examples to a prompt and compare the output with and without them.",
      "Turn your best prompt into a template with [placeholders] you can reuse.",
    ],
    resources: [
      {
        title: "Prompt Engineering Guide",
        url: "https://www.promptingguide.ai/",
        source: "DAIR.AI",
      },
      {
        title: "Prompt engineering techniques",
        url: "https://learn.microsoft.com/azure/ai-foundry/openai/concepts/prompt-engineering",
        source: "Microsoft Learn",
      },
      {
        title: "Prompt engineering guide",
        url: "https://platform.openai.com/docs/guides/prompt-engineering",
        source: "OpenAI",
      },
    ],
    next: ["rag", "ai-agents"],
    askPrompts: [
      "How do I write a better prompt?",
      "What is few-shot prompting?",
    ],
  },
  {
    slug: "ai-agents",
    title: "AI agents",
    icon: "Bot",
    level: "Intermediate",
    summary:
      "How models that can plan, use tools and take actions differ from chatbots, and how to keep them in check.",
    quickAnswer:
      "An AI agent is a system where a language model does more than answer: it decides on steps, calls tools such as search, databases or APIs, looks at the results, and keeps going until a goal is met. Good agents have clear tools, limited permissions and human checkpoints for risky actions.",
    keywords: [
      "agent",
      "agents",
      "agentic",
      "tool calling",
      "function calling",
      "multi-agent",
      "multi agent",
      "autonomous",
      "mcp",
      "orchestration",
    ],
    intro: [
      "A chatbot answers. An agent acts. It uses a language model as a reasoning engine and connects it to tools, so it can look things up, run calculations, update a record or call another service.",
      "Agents are powerful but need design discipline: the more they can do, the more carefully you should limit and observe what they do.",
    ],
    keyIdeas: [
      {
        title: "The basic loop",
        body: "Think about the goal, choose a tool, run it, read the result, then decide the next step or finish. Frameworks automate this loop, but the idea is simple.",
      },
      {
        title: "Tools are the superpower",
        body: "A tool is a function the model may call: search the web, query a database, send an email. Clear tool descriptions and narrow inputs make agents far more reliable.",
      },
      {
        title: "Memory and state",
        body: "Agents need to track what has happened so far, and sometimes remember facts between sessions. Decide deliberately what to store and for how long.",
      },
      {
        title: "Keep a human in the loop",
        body: "For actions that spend money, send messages or change data, add approval steps, give least-privilege access, and log every action.",
      },
      {
        title: "Start with one agent",
        body: "Multi-agent systems are interesting but harder to debug. Prove value with a single agent and a few tools first.",
      },
    ],
    example: {
      title: "Support triage assistant",
      body: "An agent reads a new support ticket, looks up the customer's plan in a database, searches the knowledge base, then drafts a reply and suggests a priority. A person reviews and sends it.",
    },
    misconceptions: [
      {
        myth: "Agents are fully autonomous digital employees.",
        reality:
          "Today's agents work best on bounded tasks with clear tools and oversight. They can loop, misuse a tool or misread a result.",
      },
      {
        myth: "More tools make a smarter agent.",
        reality:
          "Too many overlapping tools confuse the model. Give it only what the task needs.",
      },
    ],
    tryIt: [
      "Sketch an agent for a task you do weekly: what is the goal, what tools would it need, and where would you want to approve a step?",
      "Run through the first lesson of AI Agents for Beginners.",
      "Write a tool description for 'look up an order' that a model could not misunderstand.",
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
    next: ["rag", "enterprise-ai"],
    askPrompts: [
      "What is an AI agent and how is it different from a chatbot?",
      "How do I keep an AI agent safe?",
    ],
  },
  {
    slug: "rag",
    title: "Retrieval Augmented Generation (RAG)",
    icon: "Database",
    level: "Intermediate",
    summary:
      "How to let a model answer from your own documents, with sources, instead of relying on memory alone.",
    quickAnswer:
      "Retrieval Augmented Generation (RAG) first searches your own documents for passages relevant to a question, then gives those passages to the language model along with the question. The model answers using that material, which makes responses more current, grounded and easier to cite.",
    keywords: [
      "rag",
      "retrieval",
      "retrieval augmented",
      "vector",
      "vector search",
      "vector database",
      "chunking",
      "chunk",
      "knowledge base",
      "grounding",
      "grounded",
      "chat with documents",
      "my own data",
      "azure ai search",
    ],
    intro: [
      "A language model only knows what was in its training data, and that may be old or missing your private information. RAG solves this by fetching relevant material at question time.",
      "It is one of the most common patterns for business AI: a helpful assistant that answers from your policies, manuals or product docs and shows where the answer came from.",
    ],
    keyIdeas: [
      {
        title: "Retrieve, then generate",
        body: "Step one: find the passages most relevant to the question. Step two: ask the model to answer using only those passages.",
      },
      {
        title: "Chunking and embeddings",
        body: "Documents are split into chunks, and each chunk is turned into an embedding so that meaning-based (vector) search can find it.",
      },
      {
        title: "Hybrid search works well",
        body: "Combining keyword search with vector search, then re-ranking results, usually beats either one alone.",
      },
      {
        title: "Grounding and citations",
        body: "Instruct the model to answer from the supplied sources and to say when they do not contain the answer. Show the sources to users.",
      },
      {
        title: "Quality lives in retrieval",
        body: "If the wrong passages are retrieved, even the best model gives a poor answer. Evaluate retrieval separately from generation.",
      },
    ],
    example: {
      title: "HR policy assistant",
      body: "An employee asks about parental leave. The system finds the two most relevant paragraphs in the HR handbook, gives them to the model, and returns a short answer with links to those paragraphs.",
    },
    misconceptions: [
      {
        myth: "RAG removes hallucinations.",
        reality:
          "It reduces them by grounding answers, but you still need clear instructions, good retrieval and evaluation.",
      },
      {
        myth: "RAG and fine-tuning are the same thing.",
        reality:
          "RAG supplies knowledge at question time. Fine-tuning changes the model's behaviour or style through extra training. Use RAG first for changing facts.",
      },
    ],
    tryIt: [
      "Choose a small set of documents you know well and write 10 questions you would expect to be answerable from them.",
      "Experiment with chunk sizes and see how answers change.",
      "Add 'If the sources do not contain the answer, say so' to your prompt and test with an unanswerable question.",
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
      {
        title: "Generative AI for Beginners",
        url: "https://github.com/microsoft/generative-ai-for-beginners",
        source: "Microsoft, GitHub",
      },
    ],
    next: ["enterprise-ai", "responsible-ai"],
    askPrompts: [
      "What is RAG and when should I use it?",
      "RAG or fine-tuning: which one should I start with?",
    ],
  },
  {
    slug: "enterprise-ai",
    title: "Enterprise AI",
    icon: "Building2",
    level: "Advanced",
    summary:
      "Moving from a clever demo to a dependable solution: data, security, cost, evaluation and operations.",
    quickAnswer:
      "Enterprise AI means taking AI from a demo to something an organisation can rely on. It adds the less glamorous parts: protecting data and identities, picking the right models, evaluating quality, controlling cost and latency, monitoring in production and fitting into existing systems and governance.",
    keywords: [
      "enterprise",
      "production",
      "architecture",
      "architect",
      "governance",
      "security",
      "landing zone",
      "scale",
      "cost",
      "llmops",
      "mlops",
      "evaluation",
      "evaluate",
      "azure",
      "foundry",
      "business",
    ],
    intro: [
      "A demo that works on your laptop is the start, not the finish. Enterprises need AI that is secure, reliable, affordable and accountable.",
      "This topic is about the questions architects and technical leaders should ask before and after the first prototype.",
    ],
    keyIdeas: [
      {
        title: "Start from the business outcome",
        body: "Define the user, the problem and a measurable result first. Choose the technology to fit, not the other way round.",
      },
      {
        title: "Data and access",
        body: "AI often touches sensitive data. Use identity-based access, least privilege, data classification and clear rules on what may be sent to which model.",
      },
      {
        title: "Evaluate before and after launch",
        body: "Build a test set of real questions and expected answers. Measure quality, safety, latency and cost, and re-run it whenever you change a model or prompt.",
      },
      {
        title: "Design for operations",
        body: "Plan for monitoring, logging, rate limits, fallbacks, model version changes and a way for users to give feedback.",
      },
      {
        title: "Governance and people",
        body: "Decide who owns the system, who approves changes, and how users are trained. Adoption is as much about change management as technology.",
      },
    ],
    example: {
      title: "Internal knowledge assistant",
      body: "A pilot answers staff questions from policy documents. To reach production the team adds single sign-on, document-level permissions in search, content filtering, an evaluation suite, cost alerts and a feedback button.",
    },
    misconceptions: [
      {
        myth: "If the prototype works, production is a small step.",
        reality:
          "Security, evaluation, scale and support usually take most of the effort.",
      },
      {
        myth: "One model will suit every use case.",
        reality:
          "Different tasks justify different models, sizes and costs. Keep your design flexible.",
      },
    ],
    tryIt: [
      "Write a one-page brief for an AI idea: user, problem, data needed, risks and one success measure.",
      "List the five questions you would ask before letting an AI assistant see customer data.",
      "Create a 20-question test set for an assistant you are considering.",
    ],
    resources: [
      {
        title: "Azure Architecture Center: AI and machine learning",
        url: "https://learn.microsoft.com/azure/architecture/ai-ml/",
        source: "Microsoft Learn",
      },
      {
        title: "Cloud Adoption Framework: AI scenario",
        url: "https://learn.microsoft.com/azure/cloud-adoption-framework/scenarios/ai/",
        source: "Microsoft Learn",
      },
      {
        title: "Azure Well-Architected Framework: AI workloads",
        url: "https://learn.microsoft.com/azure/well-architected/ai/",
        source: "Microsoft Learn",
      },
      {
        title: "Evaluation of generative AI applications",
        url: "https://learn.microsoft.com/azure/ai-foundry/concepts/evaluation-approach-gen-ai",
        source: "Microsoft Learn",
      },
    ],
    next: ["responsible-ai"],
    askPrompts: [
      "What changes when I take an AI prototype to production?",
      "How do I evaluate an AI assistant before launch?",
    ],
  },
  {
    slug: "responsible-ai",
    title: "Responsible AI",
    icon: "ShieldCheck",
    level: "Beginner",
    summary:
      "Fairness, privacy, safety and transparency: the habits that make AI trustworthy for the people who use it.",
    quickAnswer:
      "Responsible AI means designing, building and using AI so that it is fair, reliable and safe, respects privacy and security, is inclusive, is transparent about what it is and how it works, and has people accountable for it. It is practised throughout a project, not added at the end.",
    keywords: [
      "responsible ai",
      "ethics",
      "ethical",
      "bias",
      "fairness",
      "privacy",
      "safety",
      "transparency",
      "risk",
      "trust",
      "guardrails",
      "content safety",
      "red team",
      "red teaming",
      "regulation",
    ],
    intro: [
      "AI systems affect real people: who gets a loan, which CV is shortlisted, what information someone sees. Responsible AI is the practice of anticipating harm and designing to reduce it.",
      "It is not only for specialists. Anyone who picks, builds or uses AI can ask good questions.",
    ],
    keyIdeas: [
      {
        title: "Fairness",
        body: "Check whether a system works equally well for different groups of people. Biased data leads to biased outcomes.",
      },
      {
        title: "Reliability and safety",
        body: "Test for failure modes, including misuse. Use content filters and guardrails, and plan what happens when the AI is wrong.",
      },
      {
        title: "Privacy and security",
        body: "Collect only what you need, protect it, and know what a service does with the data you send it. Do not paste confidential information into tools you are not approved to use.",
      },
      {
        title: "Transparency and accountability",
        body: "Tell people when they are dealing with AI, explain its limits, and name a human or team responsible for outcomes.",
      },
      {
        title: "Keep people in control",
        body: "For high-impact decisions, AI should support human judgement, not replace it.",
      },
    ],
    example: {
      title: "AI-assisted CV screening",
      body: "Before using a model to rank applicants, a team checks whether results differ unfairly by gender or background, keeps recruiters in the decision seat, and gives candidates a way to ask for a human review.",
    },
    misconceptions: [
      {
        myth: "Responsible AI slows innovation down.",
        reality:
          "Catching issues early is cheaper than fixing a public failure. It builds the trust that adoption depends on.",
      },
      {
        myth: "If the model is accurate overall, it is fair.",
        reality:
          "Average accuracy can hide poor performance for specific groups. Look at the details.",
      },
    ],
    tryIt: [
      "Pick an AI feature you use. Who could it harm if it got things wrong, and what would you want to happen then?",
      "Write a short 'what this AI can and cannot do' note for something you build.",
      "Review the data you share with AI tools at work against your organisation's policy.",
    ],
    resources: [
      {
        title: "Responsible use of AI overview",
        url: "https://learn.microsoft.com/azure/ai-services/responsible-use-of-ai-overview",
        source: "Microsoft Learn",
      },
      {
        title: "AI Risk Management Framework",
        url: "https://www.nist.gov/itl/ai-risk-management-framework",
        source: "NIST",
      },
      {
        title: "Content filtering in Azure AI Foundry",
        url: "https://learn.microsoft.com/azure/ai-foundry/concepts/content-filtering",
        source: "Microsoft Learn",
      },
      {
        title: "AI Red Teaming Agent",
        url: "https://learn.microsoft.com/azure/ai-foundry/concepts/ai-red-teaming-agent",
        source: "Microsoft Learn",
      },
    ],
    next: ["enterprise-ai"],
    askPrompts: [
      "What does responsible AI mean in practice?",
      "How can bias creep into an AI system?",
    ],
  },
];

export const getTopic = (slug: string) => topics.find((t) => t.slug === slug);
