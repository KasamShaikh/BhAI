import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LevelBadge, PageHero } from "@/components/ui";
import { getIcon } from "@/components/icons";
import { paths } from "@/lib/content/paths";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Learning paths",
  description:
    "Six guided AI learning paths, from AI Beginner to Enterprise AI Architect, each with prerequisites, objectives, a suggested sequence and exercises.",
  path: "/paths/",
});

export default function PathsPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Learning paths"
        title="Pick a route that fits where you are going."
        description="Every path shows who it is for, what you need first, what you will learn, the order to follow and practical exercises."
      />
      <section aria-label="All learning paths" className="py-16 sm:py-20">
        <ul className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 md:grid-cols-2">
          {paths.map((path) => {
            const Icon = getIcon(path.icon);
            return (
              <li key={path.slug}>
                <Link
                  href={`/paths/${path.slug}/`}
                  className="group flex h-full flex-col rounded-3xl border border-brand-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(30,48,54,0.09)] sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-lilac text-brand-purple">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <LevelBadge level={path.level} />
                  </div>
                  <h2 className="mt-5 text-2xl font-semibold tracking-tight text-brand-ink">
                    {path.title}
                  </h2>
                  <p className="mt-2 text-brand-muted">{path.tagline}</p>
                  <p className="mt-4 text-sm leading-6 text-brand-muted">
                    <span className="font-semibold text-brand-ink">For: </span>
                    {path.forWho}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-purple">
                    View path · {path.steps.length} steps
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
