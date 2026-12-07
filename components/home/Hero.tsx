import { Sparkles } from "lucide-react";
import { ButtonLink, TextLink } from "@/components/ui";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-44">
      <div className="pointer-events-none absolute -right-36 -top-32 h-[34rem] w-[34rem] rounded-full bg-brand-mint/70 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-brand-line bg-white/80 px-4 py-2 text-sm font-medium text-brand-ink">
            <Sparkles className="h-4 w-4 text-brand-purple" aria-hidden="true" />
            Your friendly AI companion
          </p>

          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-0.045em] text-brand-ink sm:text-6xl lg:text-7xl">
            Make AI make sense.
            <span className="mt-2 block text-brand-purple">Then make something real.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-brand-muted sm:text-xl">
            Explore artificial intelligence, understand emerging technologies, experiment with AI
            tools and turn your ideas into practical solutions. Your journey with AI starts here.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/learn/">Start Learning</ButtonLink>
            <ButtonLink href="/ask/" variant="secondary">
              Ask Bhai
            </ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="rounded-[2rem] border border-brand-line bg-white p-5 shadow-[0_24px_80px_rgba(30,48,54,0.10)] sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-purple">
              Example conversation
            </p>
            <div className="mt-5 space-y-4">
              <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-brand-ink px-4 py-3 text-sm leading-6 text-white">
                What is RAG, in simple words?
              </div>
              <div className="max-w-[92%] rounded-2xl rounded-bl-md bg-brand-paper px-4 py-3 text-sm leading-6 text-brand-ink">
                It means the AI looks up the right pages from your documents first, then writes its
                answer from them. That keeps answers grounded and easier to check.
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between gap-3 border-t border-brand-line pt-4">
              <p className="text-xs text-brand-muted">Plain-language answers with next steps.</p>
              <TextLink href="/ask/">Try Ask Bhai</TextLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
