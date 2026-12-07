import { ButtonLink } from "@/components/ui";

export default function AskCta() {
  return (
    <section aria-labelledby="ask-cta-heading" className="px-5 py-20 sm:px-8 sm:py-24">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-brand-ink px-6 py-14 text-center sm:px-12 sm:py-16">
        <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-brand-purple/40 blur-3xl" />
        <div className="relative mx-auto max-w-2xl">
          <h2
            id="ask-cta-heading"
            className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Not sure where to begin?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
            Start with one good question. Bhai will explain it simply and point you to what to read
            or build next.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/ask/" variant="dark">
              Ask Bhai
            </ButtonLink>
            <ButtonLink
              href="/paths/"
              variant="secondary"
              className="!border-white/30 !bg-transparent !text-white hover:!bg-white/10"
            >
              Browse learning paths
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
