import Link from "next/link";
import { ArrowRight, BookOpen, UsersRound } from "lucide-react";

export default function SocialProof() {
  return (
    <section id="community" className="bg-brand-mint/45 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-purple">
            Learning is better together
          </p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-brand-ink sm:text-5xl">
            Bring your questions.
            <span className="block text-brand-muted">Leave with a next step.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-brand-muted sm:text-lg">
            Whether you are learning on your own or helping a group get started,
            Bhai can help make the path clearer. Tell us what you are curious
            about and we will figure out a useful place to begin.
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-2 font-semibold text-brand-purple hover:text-brand-ink"
          >
            Start a conversation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-white p-6 sm:col-span-2 sm:p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-lilac text-brand-purple">
              <BookOpen className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-xl font-semibold text-brand-ink">
              Learn at your own pace
            </h3>
            <p className="mt-2 max-w-lg text-sm leading-6 text-brand-muted">
              Take one idea at a time, try it out, and come back whenever
              you’re ready for more.
            </p>
          </div>
          <div className="rounded-3xl bg-brand-purple p-6 text-white sm:p-7">
            <UsersRound className="h-5 w-5 text-brand-orange-light" />
            <h3 className="mt-4 text-lg font-semibold">Bring a group</h3>
            <p className="mt-2 text-sm leading-6 text-white/75">
              Exploring AI with a team, class, or community? Let’s make it
              hands-on.
            </p>
          </div>
          <div className="flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-7">
            <p className="text-4xl font-semibold tracking-tight text-brand-orange">Ask</p>
            <p className="mt-5 text-sm leading-6 text-brand-muted">
              A real question is a great place to start learning.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
