import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EmptyState, LevelBadge, PageHero, SectionHeading, TextLink } from "@/components/ui";
import ResourceList from "@/components/ResourceList";
import SocialLinks from "@/components/SocialLinks";
import { challenges, recommendedResources } from "@/lib/content/grow";
import { paths } from "@/lib/content/paths";
import { getProject } from "@/lib/content/projects";
import { getTopic } from "@/lib/content/topics";
import { askLink } from "@/lib/content/links";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Grow your AI skills",
  description:
    "Learning journeys, recommended resources, practical challenges and community updates to keep building your AI skills.",
  path: "/grow/",
});

const jumpLinks = [
  { href: "#journeys", label: "Learning journeys" },
  { href: "#resources", label: "Resources" },
  { href: "#challenges", label: "Challenges" },
  { href: "#community", label: "Community" },
  { href: "#updates", label: "Updates" },
];

export default function GrowPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Grow"
        title="Keep learning. Keep building."
        description="AI changes quickly. This is where you find your next journey, trusted resources, small challenges and ways to connect."
      >
        <nav aria-label="On this page">
          <ul className="flex flex-wrap gap-2">
            {jumpLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="inline-flex rounded-full border border-brand-line bg-brand-paper px-4 py-2 text-sm font-medium text-brand-ink transition hover:border-brand-purple/40 hover:text-brand-purple"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <section id="journeys" aria-labelledby="journeys-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div id="journeys-heading">
            <SectionHeading
              eyebrow="Learning journeys"
              title="Choose a path"
              muted="and follow it step by step."
            />
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {paths.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/paths/${p.slug}/`}
                  className="flex h-full flex-col rounded-2xl border border-brand-line bg-white p-5 transition hover:border-brand-purple/40"
                >
                  <LevelBadge level={p.level} />
                  <span className="mt-3 font-semibold text-brand-ink">{p.title}</span>
                  <span className="mt-1 flex-1 text-sm leading-6 text-brand-muted">{p.tagline}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-purple">
                    View path <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="resources" aria-labelledby="resources-heading" className="border-y border-brand-line bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div id="resources-heading">
            <SectionHeading
              eyebrow="Recommended resources"
              title="Trusted places to learn more."
              description="Free, well-maintained courses and guides from reputable sources."
            />
          </div>
          <div className="mt-10">
            <ResourceList resources={recommendedResources} />
          </div>
        </div>
      </section>

      <section id="challenges" aria-labelledby="challenges-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div id="challenges-heading">
            <SectionHeading
              eyebrow="Practical challenges"
              title="Small tasks,"
              muted="real skills."
              description="Try one this week. Each is designed to take a short, focused session."
            />
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {challenges.map((c, i) => {
              const topic = c.topic ? getTopic(c.topic) : undefined;
              const project = c.project ? getProject(c.project) : undefined;
              return (
                <li key={c.title} className="flex flex-col rounded-3xl border border-brand-line bg-white p-6">
                  <span className="text-sm font-semibold text-brand-muted">
                    Challenge {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-brand-ink">{c.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-brand-muted">{c.description}</p>
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                    {topic && <TextLink href={`/learn/${topic.slug}/`}>Read: {topic.title}</TextLink>}
                    {project && <TextLink href={`/build/${project.slug}/`}>Project outline</TextLink>}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section id="community" aria-labelledby="community-heading" className="border-t border-brand-line bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div id="community-heading">
            <SectionHeading eyebrow="Community" title="Learn alongside others." />
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <EmptyState
              title="Community events"
              action={<SocialLinks />}
            >
              No events are scheduled right now. When one is confirmed it will be listed here. Follow
              Bhai to hear first.
            </EmptyState>
            <EmptyState
              title="Expert contributions"
              action={<TextLink href="/contact/">Get in touch to contribute</TextLink>}
            >
              There are no guest articles or talks yet. If you work with AI and would like to share a
              lesson, a project or a story, Bhai would love to hear from you.
            </EmptyState>
          </div>
        </div>
      </section>

      <section id="updates" aria-labelledby="updates-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div id="updates-heading">
            <SectionHeading eyebrow="AI learning updates" title="What is new." />
          </div>
          <div className="mt-10 max-w-2xl">
            <EmptyState
              title="No updates published yet"
              action={<TextLink href={askLink("Where should I start learning AI?")}>Ask Bhai where to start</TextLink>}
            >
              Updates on new lessons, projects and learning resources will appear here as they are
              added.
            </EmptyState>
          </div>
        </div>
      </section>
    </main>
  );
}
