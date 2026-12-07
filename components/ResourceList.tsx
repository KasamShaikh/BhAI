import { ExternalLink } from "lucide-react";
import type { Resource } from "@/lib/content/types";

export default function ResourceList({ resources }: { resources: Resource[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {resources.map((r) => (
        <li key={r.url}>
          <a
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full items-start justify-between gap-3 rounded-2xl border border-brand-line bg-white p-4 transition hover:border-brand-purple/40"
          >
            <span>
              <span className="block text-sm font-semibold text-brand-ink group-hover:text-brand-purple">
                {r.title}
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
              <span className="mt-0.5 block text-xs text-brand-muted">{r.source}</span>
              {r.note && <span className="mt-2 block text-sm leading-6 text-brand-muted">{r.note}</span>}
            </span>
            <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-brand-muted" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
