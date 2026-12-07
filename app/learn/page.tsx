import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LevelBadge, PageHero, SectionHeading, TextLink } from "@/components/ui";
import { getIcon } from "@/components/icons";
import { topics } from "@/lib/content/topics";
import { paths } from "@/lib/content/paths";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Learn AI",
  description:
    "Plain-language lessons on AI fundamentals, generative AI, LLMs, prompt engineering, AI agents, RAG, enterprise AI and responsible AI.",
  path: "/learn/",
});

export default function LearnPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Learn"
        title="Understand AI, one clear topic at a time."
        description="Eight short lessons in plain language. Each one has key ideas, a real example, common myths, things to try and trusted places to go deeper."
      />

      <section aria-labelledby="topics-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 id="topics-heading" className="sr-only">
            Topics
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((topic, index) => {
              const Icon = getIcon(topic.icon);
              return (
                <li key={topic.slug}>
                  <Link
                    href={`/learn/${topic.slug}/`}
                    className="group flex h-full flex-col rounded-3xl border border-brand-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(30,48,54,0.09)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-lilac text-brand-purple">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-semibold text-brand-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-semibold tracking-tight text-brand-ink">
                      {topic.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-brand-muted">{topic.summary}</p>
                    <div className="mt-5 flex items-center justify-between">
                      <LevelBadge level={topic.level} />
                      <ArrowRight
                        className="h-4 w-4 text-brand-purple transition group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="paths-heading" className="border-t border-brand-line bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div id="paths-heading">
              <SectionHeading
                eyebrow="Prefer a guided route?"
                title="Follow a learning path."
                description="Paths combine topics, projects and trusted resources in a suggested order."
              />
            </div>
            <TextLink href="/paths/">See all learning paths</TextLink>
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {paths.map((path) => (
              <li key={path.slug}>
                <Link
                  href={`/paths/${path.slug}/`}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-brand-line bg-brand-paper px-5 py-4 transition hover:border-brand-purple/40 hover:bg-white"
                >
                  <span>
                    <span className="block text-sm font-semibold text-brand-ink">{path.title}</span>
                    <span className="block text-xs text-brand-muted">{path.level}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-brand-purple" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
