import Link from "next/link";
import { ArrowLeft, MessageSquareText } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-paper px-5 py-16">
      <div className="w-full max-w-xl rounded-[2rem] border border-brand-line bg-white px-7 py-12 text-center shadow-[0_24px_80px_rgba(30,48,54,0.08)] sm:px-12 sm:py-16">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-lilac text-brand-purple">
          <MessageSquareText className="h-8 w-8" />
        </div>
        <p className="mt-7 text-sm font-semibold uppercase tracking-[0.16em] text-brand-purple">
          #AskBhai
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-brand-ink sm:text-4xl">
          Contact is temporarily unavailable.
        </h1>
        <p className="mt-4 text-base leading-7 text-brand-muted">
          The contact form is paused while this site runs as a static page.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-purple px-6 py-3 font-semibold text-white transition hover:bg-brand-purple-dark"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Bhai
        </Link>
      </div>
    </main>
  );
}
