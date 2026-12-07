import Link from "next/link";
import {
  Bot,
  Code2,
  Compass,
  Lightbulb,
  type LucideIcon,
} from "lucide-react";

const paths: {
  number: string;
  icon: LucideIcon;
  category: string;
  title: string;
  description: string;
  accent: string;
}[] = [
  {
    number: "01",
    icon: Lightbulb,
    category: "Start here",
    title: "AI, without the jargon",
    description:
      "Get comfortable with the ideas behind modern AI and learn where it can be genuinely useful in your day-to-day.",
    accent: "bg-brand-lilac text-brand-purple",
  },
  {
    number: "02",
    icon: Bot,
    category: "Explore",
    title: "Make sense of AI tools",
    description:
      "Explore assistants, prompts, and workflows. Learn how to choose the right tool instead of chasing every new one.",
    accent: "bg-brand-mint text-brand-ink",
  },
  {
    number: "03",
    icon: Code2,
    category: "Build",
    title: "Bring an idea to life",
    description:
      "Go from a small idea to a working prototype with practical, step-by-step guidance and room to experiment.",
    accent: "bg-[#fce9df] text-[#bd5738]",
  },
  {
    number: "04",
    icon: Compass,
    category: "Keep going",
    title: "Grow with confidence",
    description:
      "Find your next challenge, build good habits, and make thoughtful choices as AI keeps changing.",
    accent: "bg-[#f2edcc] text-[#766622]",
  },
];

export default function Services() {
  return (
    <section id="paths" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-purple">
              Find your starting point
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-ink sm:text-5xl">
              A good next step,{" "}
              <span className="text-brand-muted">wherever you are.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-brand-muted">
            No need to know everything before you begin. Pick a direction that
            feels useful and learn as you go.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {paths.map((path) => (
            <article
              key={path.number}
              className="group flex min-h-[310px] flex-col rounded-3xl border border-brand-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(30,48,54,0.09)] sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-brand-muted">{path.number}</span>
                <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${path.accent}`}>
                  <path.icon className="h-5 w-5" />
                </span>
              </div>
              <p className="mt-7 text-xs font-semibold uppercase tracking-[0.15em] text-brand-purple">
                {path.category}
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-brand-ink">
                {path.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-brand-muted">
                {path.description}
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-ink transition group-hover:text-brand-purple"
              >
                Ask Bhai about it
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
