import { POSITIONING } from "@/lib/site";
import { Eyebrow } from "@/components/ui";

const audiences = ["Beginners", "Business users", "Architects", "Developers"];

export default function Overview() {
  return (
    <section aria-labelledby="overview-heading" className="border-y border-brand-line bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <Eyebrow>What is Bhai.AI?</Eyebrow>
          <h2
            id="overview-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-brand-ink sm:text-4xl"
          >
            AI should not feel complicated.
          </h2>
          <p className="mt-5 text-base leading-7 text-brand-muted sm:text-lg">{POSITIONING}</p>
        </div>

        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-brand-paper p-6">
            <dt className="text-sm font-semibold text-brand-ink">Who is it for?</dt>
            <dd className="mt-3 flex flex-wrap gap-2">
              {audiences.map((a) => (
                <span
                  key={a}
                  className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-brand-ink"
                >
                  {a}
                </span>
              ))}
            </dd>
          </div>
          <div className="rounded-3xl bg-brand-paper p-6">
            <dt className="text-sm font-semibold text-brand-ink">What can you do here?</dt>
            <dd className="mt-3 text-sm leading-6 text-brand-muted">
              Learn the concepts, ask questions, follow practical projects and plan your next skill.
            </dd>
          </div>
          <div className="rounded-3xl bg-brand-paper p-6 sm:col-span-2">
            <dt className="text-sm font-semibold text-brand-ink">Why use it?</dt>
            <dd className="mt-3 text-sm leading-6 text-brand-muted">
              Explanations are in plain language, projects are practical, and nothing assumes you
              already know the jargon. Start where you are and build from there.
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
