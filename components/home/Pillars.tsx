import Link from "next/link";
import { ArrowRight, BookOpen, Hammer, MessageCircleQuestion, Sprout } from "lucide-react";
import { SectionHeading } from "@/components/ui";

const pillars = [
  {
    icon: BookOpen,
    name: "Learn",
    headline: "Understand AI",
    description: "Eight clear topics, from fundamentals to responsible AI, plus guided learning paths.",
    href: "/learn/",
    accent: "bg-brand-lilac text-brand-purple",
  },
  {
    icon: MessageCircleQuestion,
    name: "Ask",
    headline: "Meet Bhai",
    description: "Ask questions in everyday language and get simple explanations with examples.",
    href: "/ask/",
    accent: "bg-brand-mint text-[#1f5a43]",
  },
  {
    icon: Hammer,
    name: "Build",
    headline: "Create with AI",
    description: "Practical projects: apps, agents, RAG, automation and enterprise solutions.",
    href: "/build/",
    accent: "bg-[#fdf1d6] text-[#7a5a00]",
  },
  {
    icon: Sprout,
    name: "Grow",
    headline: "Develop your skills",
    description: "Learning journeys, curated resources, challenges and community.",
    href: "/grow/",
    accent: "bg-[#e6ecf7] text-[#2d4a86]",
  },
];

export default function Pillars() {
  return (
    <section aria-labelledby="pillars-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div id="pillars-heading">
          <SectionHeading
            eyebrow="Four ways to use Bhai"
            title="Learn. Ask. Build."
            muted="Then keep growing."
          />
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <Link
              key={p.name}
              href={p.href}
              className="group flex flex-col rounded-3xl border border-brand-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(30,48,54,0.09)]"
            >
              <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${p.accent}`}>
                <p.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight text-brand-ink">{p.name}</h3>
              <p className="text-sm font-semibold text-brand-purple">{p.headline}</p>
              <p className="mt-3 flex-1 text-sm leading-6 text-brand-muted">{p.description}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-ink transition group-hover:text-brand-purple">
                Open {p.name}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
