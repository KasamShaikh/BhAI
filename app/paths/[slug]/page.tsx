import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { Breadcrumb, LevelBadge } from "@/components/ui";
import ResourceList from "@/components/ResourceList";
import { getPath, paths } from "@/lib/content/paths";
import { resolveStep } from "@/lib/content/links";
import { pageMetadata } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return paths.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const path = getPath(slug);
  if (!path) return {};
  return pageMetadata({
    title: `${path.title} learning path`,
    description: `${path.tagline} ${path.forWho}`,
    path: `/paths/${path.slug}/`,
  });
}

const h2 = "text-2xl font-semibold tracking-tight text-brand-ink";

export default async function PathPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const path = getPath(slug);
  if (!path) notFound();

  const index = paths.findIndex((p) => p.slug === path.slug);
  const nextPath = paths[index + 1];

  return (
    <main id="main" className="pb-20 pt-28 sm:pt-36">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Breadcrumb
          trail={[
            { label: "Learning paths", href: "/paths/" },
            { label: path.title },
          ]}
        />
        <LevelBadge level={path.level} />
        <h1 className="mt-4 text-4xl font-semibold leading-[1.1] tracking-[-0.03em] text-brand-ink sm:text-5xl">
          {path.title}
        </h1>
        <p className="mt-5 text-lg leading-8 text-brand-muted">{path.tagline}</p>

        <section aria-labelledby="who" className="mt-12 rounded-3xl bg-white p-6 sm:p-8">
          <h2 id="who" className={h2}>
            Who it is for
          </h2>
          <p className="mt-3 leading-7 text-brand-muted">{path.forWho}</p>
          <h3 className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-brand-purple">
            Before you start
          </h3>
          <ul className="mt-2 space-y-1.5 text-brand-muted">
            {path.prerequisites.map((p) => (
              <li key={p}>• {p}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="objectives" className="mt-12">
          <h2 id="objectives" className={h2}>
            What you will be able to do
          </h2>
          <ul className="mt-5 space-y-3">
            {path.objectives.map((o) => (
              <li key={o} className="flex items-start gap-3 text-brand-ink">
                <Check className="mt-1 h-4 w-4 shrink-0 text-brand-purple" aria-hidden="true" />
                {o}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="sequence" className="mt-12">
          <h2 id="sequence" className={h2}>
            Suggested sequence
          </h2>
          <ol className="mt-6 space-y-4">
            {path.steps.map((step, i) => {
              const link = resolveStep(step);
              return (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-purple text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <div className="flex-1 rounded-2xl border border-brand-line bg-white p-5">
                    <h3 className="font-semibold text-brand-ink">{step.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-brand-muted">{step.description}</p>
                    {link &&
                      (link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-purple hover:text-brand-ink"
                        >
                          {link.label}
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-purple hover:text-brand-ink"
                        >
                          {link.label}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      ))}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section aria-labelledby="exercises" className="mt-12 rounded-3xl bg-brand-ink p-6 text-white sm:p-8">
          <h2 id="exercises" className="text-2xl font-semibold tracking-tight">
            Practical exercises
          </h2>
          <ul className="mt-4 space-y-3 text-white/80">
            {path.exercises.map((e) => (
              <li key={e} className="flex gap-3">
                <span aria-hidden="true" className="text-brand-orange-light">
                  →
                </span>
                {e}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="resources" className="mt-12">
          <h2 id="resources" className={h2}>
            More resources
          </h2>
          <div className="mt-5">
            <ResourceList resources={path.resources} />
          </div>
        </section>

        {nextPath && (
          <nav aria-label="Next path" className="mt-14 border-t border-brand-line pt-8">
            <p className="text-sm text-brand-muted">Next path</p>
            <Link
              href={`/paths/${nextPath.slug}/`}
              className="mt-2 inline-flex items-center gap-2 text-lg font-semibold text-brand-ink hover:text-brand-purple"
            >
              {nextPath.title}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        )}
      </div>
    </main>
  );
}
