import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MessageCircleQuestion } from "lucide-react";
import { Breadcrumb, LevelBadge } from "@/components/ui";
import ResourceList from "@/components/ResourceList";
import { getTopic, topics } from "@/lib/content/topics";
import { pageMetadata } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) return {};
  return pageMetadata({
    title: topic.title,
    description: topic.summary,
    path: `/learn/${topic.slug}/`,
  });
}

const h2 = "text-2xl font-semibold tracking-tight text-brand-ink";

export default async function TopicPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();

  const next = topic.next.map((s) => getTopic(s)).filter((t) => !!t);

  return (
    <main id="main" className="pb-20 pt-28 sm:pt-36">
      <article className="mx-auto max-w-3xl px-5 sm:px-8">
        <Breadcrumb
          trail={[
            { label: "Learn", href: "/learn/" },
            { label: topic.title },
          ]}
        />
        <LevelBadge level={topic.level} />
        <h1 className="mt-4 text-4xl font-semibold leading-[1.1] tracking-[-0.03em] text-brand-ink sm:text-5xl">
          {topic.title}
        </h1>
        <div className="mt-6 space-y-4 text-lg leading-8 text-brand-muted">
          {topic.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <aside className="mt-8 rounded-3xl bg-brand-mint/60 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1f5a43]">In short</p>
          <p className="mt-2 text-base leading-7 text-brand-ink">{topic.quickAnswer}</p>
        </aside>

        <section aria-labelledby="ideas" className="mt-14">
          <h2 id="ideas" className={h2}>
            Key ideas
          </h2>
          <ul className="mt-6 space-y-4">
            {topic.keyIdeas.map((idea) => (
              <li key={idea.title} className="rounded-2xl border border-brand-line bg-white p-5">
                <h3 className="font-semibold text-brand-ink">{idea.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-brand-muted sm:text-base sm:leading-7">
                  {idea.body}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="example" className="mt-14">
          <h2 id="example" className={h2}>
            A real-world example
          </h2>
          <div className="mt-6 rounded-3xl bg-brand-ink p-6 text-white sm:p-8">
            <h3 className="font-semibold text-brand-orange-light">{topic.example.title}</h3>
            <p className="mt-2 leading-7 text-white/80">{topic.example.body}</p>
          </div>
        </section>

        <section aria-labelledby="myths" className="mt-14">
          <h2 id="myths" className={h2}>
            Common myths
          </h2>
          <dl className="mt-6 space-y-4">
            {topic.misconceptions.map((m) => (
              <div key={m.myth} className="rounded-2xl border border-brand-line bg-white p-5">
                <dt className="font-semibold text-brand-ink">Myth: {m.myth}</dt>
                <dd className="mt-1.5 text-sm leading-6 text-brand-muted sm:text-base sm:leading-7">
                  <span className="font-semibold text-brand-purple">Reality: </span>
                  {m.reality}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="try" className="mt-14">
          <h2 id="try" className={h2}>
            Try it yourself
          </h2>
          <ol className="mt-6 list-decimal space-y-3 pl-6 text-base leading-7 text-brand-muted marker:font-semibold marker:text-brand-purple">
            {topic.tryIt.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="ask" className="mt-14 rounded-3xl border border-brand-line bg-white p-6 sm:p-8">
          <h2 id="ask" className="flex items-center gap-3 text-xl font-semibold text-brand-ink">
            <MessageCircleQuestion className="h-5 w-5 text-brand-purple" aria-hidden="true" />
            Ask Bhai about this
          </h2>
          <ul className="mt-4 space-y-2">
            {topic.askPrompts.map((q) => (
              <li key={q}>
                <Link
                  href={`/ask/?q=${encodeURIComponent(q)}`}
                  className="text-sm font-medium text-brand-purple hover:text-brand-ink"
                >
                  {q}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="go-deeper" className="mt-14">
          <h2 id="go-deeper" className={h2}>
            Go deeper
          </h2>
          <div className="mt-6">
            <ResourceList resources={topic.resources} />
          </div>
        </section>

        {next.length > 0 && (
          <nav aria-label="Next topics" className="mt-14 border-t border-brand-line pt-10">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-purple">
              Up next
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {next.map(
                (t) =>
                  t && (
                    <li key={t.slug}>
                      <Link
                        href={`/learn/${t.slug}/`}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-brand-line bg-white px-5 py-4 transition hover:border-brand-purple/40"
                      >
                        <span className="font-semibold text-brand-ink">{t.title}</span>
                        <ArrowRight className="h-4 w-4 text-brand-purple" aria-hidden="true" />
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
