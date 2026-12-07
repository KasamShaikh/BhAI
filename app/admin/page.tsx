import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Admin unavailable",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main id="main" className="flex min-h-screen items-center justify-center bg-brand-paper px-5 pb-16 pt-32">
      <div className="w-full max-w-xl rounded-[2rem] border border-brand-line bg-white px-7 py-12 text-center shadow-[0_24px_80px_rgba(30,48,54,0.08)] sm:px-12 sm:py-16">
        <h1 className="text-3xl font-semibold tracking-tight text-brand-ink">
          Admin inbox unavailable
        </h1>
        <p className="mt-4 text-base leading-7 text-brand-muted">
          The admin inbox is paused while this site runs as a static page.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center rounded-full bg-brand-purple px-6 py-3 font-semibold text-white transition hover:bg-brand-purple-dark"
        >
          Back to Bhai
        </Link>
      </div>
    </main>
  );
}
