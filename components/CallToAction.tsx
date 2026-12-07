import Link from "next/link";
import { ArrowRight, MessageCircleHeart } from "lucide-react";

export default function CallToAction() {
  return (
    <section id="cta" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-brand-ink px-6 py-14 text-center sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-brand-purple/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-44 left-1/4 h-80 w-80 rounded-full bg-brand-orange/20 blur-3xl" />
        <div className="relative mx-auto max-w-2xl">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-brand-orange-light">
            <MessageCircleHeart className="h-6 w-6" />
          </div>
          <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Ready to take your first step?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-white/70 sm:text-lg">
            Tell Bhai what you want to learn or make. We’ll find a practical way
            to get you moving.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-brand-ink transition hover:bg-brand-paper"
          >
            Let’s talk
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
