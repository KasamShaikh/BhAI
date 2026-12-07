import Link from "next/link";
import { notFound } from "next/navigation";
import { Construction } from "lucide-react";
import { Breadcrumb, EmptyState, LevelBadge, Tag, TextLink } from "@/components/ui";
import ResourceList from "@/components/ResourceList";
import { getProject, projects } from "@/lib/content/projects";
import { getTopic } from "@/lib/content/topics";
import { pageMetadata } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: project.description,
    path: `/build/${project.slug}/`,
  });
}

const h2 = "text-2xl font-semibold tracking-tight text-brand-ink";

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = project.relatedTopics.map((s) => getTopic(s)).filter((t) => !!t);

  return (
    <main id="main" className="pb-20 pt-28 sm:pt-36">
      <article className="mx-auto max-w-3xl px-5 sm:px-8">
        <Breadcrumb
          trail={[
            { label: "Build", href: "/build/" },
            { label: project.title },
          ]}
        />
        <div className="flex flex-wrap items-center gap-2">
          <LevelBadge level={project.difficulty} />
          {project.status === "outline" && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fdf1d6] px-3 py-1 text-xs font-semibold text-[#7a5a00]">
              <Construction className="h-3.5 w-3.5" aria-hidden="true" />
              Guided outline
            </span>
          )}
        </div>
        <p className="mt-5 text-sm font-semibold uppercase tracking-[0.14em] text-brand-purple">
          {project.category}
        </p>
        <h1 className="mt-2 text-4xl font-semibold leading-[1.1] tracking-[-0.03em] text-brand-ink sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-5 text-lg leading-8 text-brand-muted">{project.overview}</p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>

        <aside className="mt-8 rounded-3xl bg-brand-mint/60 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1f5a43]">
            Learning outcome
          </p>
          <p className="mt-2 text-brand-ink">{project.outcome}</p>
        </aside>

        <section aria-labelledby="prereq" className="mt-12">
          <h2 id="prereq" className={h2}>
            Before you start
          </h2>
          <ul className="mt-4 space-y-2 text-brand-muted">
            {project.prerequisites.map((p) => (
              <li key={p}>• {p}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="steps" className="mt-12">
          <h2 id="steps" className={h2}>
            Outline
          </h2>
          <ol className="mt-6 space-y-4">
            {project.steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-purple text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <div className="flex-1 rounded-2xl border border-brand-line bg-white p-5">
                  <h3 className="font-semibold text-brand-ink">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-brand-muted">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="stretch" className="mt-12">
          <h2 id="stretch" className={h2}>
            Stretch goals
          </h2>
          <ul className="mt-4 space-y-2 text-brand-muted">
            {project.stretch.map((s) => (
              <li key={s}>• {s}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="official" className="mt-12">
          <h2 id="official" className={h2}>
            Official guides to follow
          </h2>
          <div className="mt-5">
            <ResourceList resources={project.resources} />
          </div>
        </section>

        <section className="mt-12">
          <EmptyState
            title="Full step-by-step tutorial: coming soon"
            action={<TextLink href="/contact/">Suggest what you would like covered</TextLink>}
          >
            This page is a guided outline, not a complete walkthrough yet. Use the official guides above
            for exact commands and screens, which change over time.
          </EmptyState>
        </section>

        {related.length > 0 && (
          <nav aria-label="Related lessons" className="mt-12 border-t border-brand-line pt-8">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-purple">
              Related lessons
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {related.map(
                (t) =>
                  t && (
                    <li key={t.slug}>
                      <Link
                        href={`/learn/${t.slug}/`}
                        className="text-sm font-semibold text-brand-ink hover:text-brand-purple"
                      >
                        {t.title}
                      </Link>
                    </li>
                  ),
              )}
            </ul>
          </nav>
        )}
      </article>
    </main>
  );
}
