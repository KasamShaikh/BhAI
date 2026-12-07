import Link from "next/link";
import { ArrowRight, BookOpen, Code2, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-36 lg:pt-44 lg:pb-28"
    >
      <div className="pointer-events-none absolute -right-36 -top-32 h-[34rem] w-[34rem] rounded-full bg-brand-mint/70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 left-[-10rem] h-[28rem] w-[28rem] rounded-full bg-brand-lilac/70 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-brand-line bg-white/80 px-4 py-2 text-sm font-medium text-brand-ink">
            <Sparkles className="h-4 w-4 text-brand-purple" />
            A friendlier way to learn AI
          </div>

          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-0.045em] text-brand-ink sm:text-6xl lg:text-7xl">
            Make AI make sense.
            <span className="mt-2 block text-brand-purple">
              Then make something real.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-brand-muted sm:text-xl">
            Clear explanations, practical projects, and a little help from Bhai
            when you need it. Start where you are and build from there.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#paths"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-purple px-6 py-3.5 font-semibold text-white transition hover:bg-brand-purple-dark"
            >
              Explore learning paths
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-line bg-white px-6 py-3.5 font-semibold text-brand-ink transition hover:border-brand-purple/40 hover:text-brand-purple"
            >
              Talk to Bhai
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-brand-muted">
            <span>Start with the basics</span>
            <span aria-hidden="true" className="text-brand-orange">✳</span>
            <span>Learn by making</span>
            <span aria-hidden="true" className="text-brand-orange">✳</span>
            <span>Keep growing</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -right-4 -top-5 h-24 w-24 rounded-full bg-brand-orange/20 blur-2xl sm:-right-8" />
          <div className="relative rounded-[2rem] border border-brand-line bg-white p-6 shadow-[0_24px_80px_rgba(30,48,54,0.10)] sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-purple">
                  Your next step
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-brand-ink">
                  From curious to capable
                </h2>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-lilac text-brand-purple">
                <BookOpen className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-4 rounded-2xl bg-brand-paper p-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-semibold text-brand-purple">1</span>
                <div>
                  <p className="font-semibold text-brand-ink">Get the idea</p>
                  <p className="mt-0.5 text-sm text-brand-muted">Understand the useful bits, simply.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-2xl bg-brand-paper p-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-semibold text-brand-purple">2</span>
                <div>
                  <p className="font-semibold text-brand-ink">Try it yourself</p>
                  <p className="mt-0.5 text-sm text-brand-muted">Turn a small idea into a real experiment.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-2xl bg-brand-paper p-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-semibold text-brand-purple">3</span>
                <div>
                  <p className="font-semibold text-brand-ink">Build on it</p>
                  <p className="mt-0.5 text-sm text-brand-muted">Ask questions and take the next step.</p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3 rounded-2xl bg-brand-ink p-4 text-white">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-brand-orange-light">
                <Code2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">Small steps. Useful skills.</p>
                <p className="mt-0.5 text-xs text-white/65">A practical path, at your pace.</p>
              </div>
              <Sparkles className="ml-auto h-4 w-4 text-brand-orange-light" />
            </div>
          </div>
          <div className="absolute -bottom-6 -left-4 flex items-center gap-2 rounded-full border border-brand-line bg-white px-4 py-2.5 text-sm font-medium text-brand-ink shadow-lg sm:-left-8">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-orange" />
            Made for curious minds
          </div>
        </div>
      </div>
    </section>
  );
}
