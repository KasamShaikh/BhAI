"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  Heart,
  Lightbulb,
  Linkedin,
  Mail,
  MessageSquareText,
  Send,
  Sparkles,
  User,
  UsersRound,
} from "lucide-react";
import { WEB3FORMS_ENDPOINT, WEB3FORMS_KEY } from "@/lib/web3forms";
import SocialLinks from "@/components/SocialLinks";

const inputClass =
  "w-full rounded-xl border border-brand-line bg-brand-paper/60 px-4 py-3.5 text-brand-ink outline-none transition placeholder:text-brand-muted/70 focus:border-brand-purple focus:ring-4 focus:ring-brand-purple/10";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    linkedin: "",
    query: "",
  });
  const [honeypot, setHoneypot] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const configured = WEB3FORMS_KEY.length > 0;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!configured) return;

    const linkedin = form.linkedin.trim();
    if (linkedin) {
      try {
        if (!new URL(linkedin).hostname.includes("linkedin.com")) throw new Error();
      } catch {
        setStatus("error");
        setMessage("Please provide a valid LinkedIn URL.");
        return;
      }
    }

    setStatus("sending");
    setMessage("");

    const payload = new FormData();
    payload.append("access_key", WEB3FORMS_KEY);
    payload.append("subject", `#AskBhai — New inquiry from ${form.name.trim()}`);
    payload.append("from_name", "Bhai website");
    payload.append("name", form.name.trim());
    payload.append("email", form.email.trim());
    if (linkedin) payload.append("LinkedIn", linkedin);
    payload.append("message", form.query.trim());
    payload.append("botcheck", honeypot ? "true" : "");

    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, { method: "POST", body: payload });
      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setMessage("Your message has been received! Bhai will get back to you soon.");
        setForm({ name: "", email: "", linkedin: "", query: "" });
      } else {
        setStatus("error");
        setMessage("Sorry, that didn't go through. Please try again in a moment.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-paper px-5 py-16">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-mint blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-brand-lilac blur-3xl" />
        <section className="relative w-full max-w-xl rounded-[2rem] border border-brand-line bg-white px-7 py-12 text-center shadow-[0_24px_80px_rgba(30,48,54,0.08)] sm:px-12 sm:py-16">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-mint text-brand-purple">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <p className="mt-7 text-sm font-semibold uppercase tracking-[0.16em] text-brand-purple">
            Message sent
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-brand-ink sm:text-4xl">
            Thanks for reaching out.
          </h1>
          <p className="mt-4 text-base leading-7 text-brand-muted">{message}</p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-purple px-6 py-3 font-semibold text-white transition hover:bg-brand-purple-dark"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Bhai
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-brand-paper px-5 pb-16 pt-6 sm:px-8 sm:pb-20 sm:pt-8">
      <div className="pointer-events-none absolute -right-40 top-20 h-[30rem] w-[30rem] rounded-full bg-brand-mint/80 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-brand-lilac/70 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <header className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3" aria-label="Bhai home">
            <img
              src={`${process.env.NEXT_PUBLIC_BASE_PATH}/logo.svg`}
              alt=""
              width={44}
              height={44}
              className="h-10 w-10 rounded-full object-cover"
            />
            <span className="text-lg font-semibold tracking-tight text-brand-ink">
              Bhai<span className="text-brand-purple">.</span>
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-white/80 px-4 py-2.5 text-sm font-medium text-brand-ink transition hover:border-brand-purple/40 hover:text-brand-purple"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back to home</span>
            <span className="sm:hidden">Home</span>
          </Link>
        </header>

        <div className="mt-12 grid items-start gap-10 lg:mt-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <section className="pt-2 lg:pt-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-white/80 px-4 py-2 text-sm font-medium text-brand-ink">
              <Heart className="h-4 w-4 fill-brand-orange text-brand-orange" />
              A good place to start
            </div>
            <h1 className="mt-6 max-w-xl text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-brand-ink sm:text-5xl lg:text-6xl">
              Got a question?
              <span className="mt-2 block text-[#e87b35]">
                Bring it to Bhai.
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-brand-muted">
              Tell us what you’re learning, building, or figuring out. We’ll
              help you find a useful next step.
            </p>

            <div className="mt-10 rounded-3xl border border-brand-line bg-white p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-lilac text-brand-purple">
                  <MessageSquareText className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-brand-ink">
                    Not sure what to ask?
                  </p>
                  <p className="mt-1 text-sm leading-6 text-brand-muted">
                    “I’m new to AI and want to know where to begin” is a
                    perfectly good first message.
                  </p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-paper px-3 py-2 text-xs font-medium text-brand-muted">
                  <Lightbulb className="h-3.5 w-3.5 text-brand-orange" />
                  Learning AI
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-paper px-3 py-2 text-xs font-medium text-brand-muted">
                  <Code2 className="h-3.5 w-3.5 text-brand-purple" />
                  Project ideas
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-paper px-3 py-2 text-xs font-medium text-brand-muted">
                  <UsersRound className="h-3.5 w-3.5 text-brand-orange" />
                  Team sessions
                </span>
              </div>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-sm font-semibold text-brand-ink">
                Prefer to connect elsewhere?
              </p>
              <SocialLinks />
            </div>

            <p className="mt-6 flex items-center gap-2 text-sm text-brand-muted">
              <Sparkles className="h-4 w-4 text-brand-orange" />
              Your details are used to get back to you.
            </p>
          </section>

          <section className="rounded-[2rem] border border-brand-line bg-white p-6 shadow-[0_24px_80px_rgba(30,48,54,0.08)] sm:p-9 lg:p-10">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-purple">
                #AskBhai
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-brand-ink sm:text-3xl">
                Let’s start a conversation.
              </h2>
              <p className="mt-2 text-sm leading-6 text-brand-muted">
                Share a little context and Bhai will take it from there.
              </p>
            </div>

            {!configured && (
              <div
                role="status"
                className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
              >
                The contact form isn’t switched on yet. Please check back soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label
                  htmlFor="contact-name"
                  className="flex items-center gap-2 text-sm font-semibold text-brand-ink"
                >
                  <User className="h-4 w-4 text-brand-purple" />
                  What should Bhai call you?
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-email"
                  className="flex items-center gap-2 text-sm font-semibold text-brand-ink"
                >
                  <Mail className="h-4 w-4 text-brand-orange" />
                  Where can Bhai reach you?
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-linkedin"
                  className="flex items-center gap-2 text-sm font-semibold text-brand-ink"
                >
                  <Linkedin className="h-4 w-4 text-brand-purple" />
                  LinkedIn
                  <span className="font-normal text-brand-muted">(optional)</span>
                </label>
                <input
                  id="contact-linkedin"
                  type="url"
                  placeholder="https://linkedin.com/in/yourprofile"
                  value={form.linkedin}
                  onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-query"
                  className="flex items-center gap-2 text-sm font-semibold text-brand-ink"
                >
                  <MessageSquareText className="h-4 w-4 text-brand-orange" />
                  What’s on your mind?
                </label>
                <textarea
                  id="contact-query"
                  required
                  rows={5}
                  placeholder="A question, an idea, or something you’re trying to build..."
                  value={form.query}
                  onChange={(e) => setForm({ ...form, query: e.target.value })}
                  className={`${inputClass} resize-y`}
                />
              </div>

              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                checked={honeypot}
                onChange={(e) => setHoneypot(e.target.checked)}
                className="hidden"
                aria-hidden="true"
              />

              {status === "error" && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "sending" || !configured}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-brand-purple px-6 py-4 font-semibold text-white transition hover:bg-brand-purple-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Sending your message...
                  </>
                ) : (
                  <>
                    Send a message
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-brand-muted">
              <span>We’ll get back to you as soon as we can.</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
