import Link from "next/link";
import { ArrowRight, Target } from "lucide-react";
import { LevelBadge, PageHero, Tag } from "@/components/ui";
import { projects } from "@/lib/content/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Build with AI",
  description:
    "Practical AI projects: your first AI app, an AI agent, a RAG application, workflow automation, enterprise AI and Microsoft Foundry experiments.",
  path: "/build/",
});

export default function BuildPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Build"
        title="Make something real with AI."
        description="Six hands-on projects, from a tiny helper app to an enterprise assistant blueprint. Each lists what you will use and what you will learn."
      >
        <p className="max-w-2xl rounded-2xl border border-brand-line bg-brand-paper px-5 py-4 text-sm leading-6 text-brand-muted">
          <span className="font-semibold text-brand-ink">Status: guided outlines. </span>
          Each project currently has a clear plan, prerequisites and trusted official guides.
          Full step-by-step tutorials are being added and will be marked when ready.
        </p>
      </PageHero>

      <section aria-label="Projects" className="py-16 sm:py-20">
        <ul className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug}>
              <article className="group flex h-full flex-col rounded-3xl border border-brand-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(30,48,54,0.09)]">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-purple">
                    {project.category}
                  </p>
                  <LevelBadge level={project.difficulty} />
                </div>
                <h2 className="mt-4 text-xl font-semibold tracking-tight text-brand-ink">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-brand-muted">{project.description}</p>

                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                  {project.technologies.map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 flex flex-1 items-start gap-2 text-sm leading-6 text-brand-ink">
                  <Target className="mt-1 h-4 w-4 shrink-0 text-brand-purple" aria-hidden="true" />
                  <span>
                    <span className="font-semibold">You will learn: </span>
                    {project.outcome}
                  </span>
                </p>

                <Link
                  href={`/build/${project.slug}/`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-purple hover:text-brand-ink"
                >
                  Explore tutorial outline
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
