import Link from "next/link";
import { SectionHeading, LevelBadge, TextLink } from "@/components/ui";
import { getIcon } from "@/components/icons";
import { paths } from "@/lib/content/paths";

export default function PathsPreview() {
  return (
    <section aria-labelledby="paths-heading" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div id="paths-heading">
            <SectionHeading
              eyebrow="Learning paths"
              title="A clear route,"
              muted="wherever you start."
              description="Each path lists who it is for, what you need first, what you will learn and the order to follow."
            />
          </div>
          <TextLink href="/paths/">See all paths</TextLink>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {paths.map((path) => {
            const Icon = getIcon(path.icon);
            return (
              <li key={path.slug}>
                <Link
                  href={`/paths/${path.slug}/`}
                  className="group flex h-full flex-col rounded-3xl border border-brand-line bg-brand-paper p-6 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_48px_rgba(30,48,54,0.09)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-brand-purple group-hover:bg-brand-lilac">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <LevelBadge level={path.level} />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-brand-ink">{path.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-brand-muted">{path.tagline}</p>
                  <span className="mt-5 text-sm font-semibold text-brand-purple">
                    {path.steps.length} steps →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
