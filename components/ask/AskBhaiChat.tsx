"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUp, ExternalLink, Info, RotateCcw } from "lucide-react";
import { askProvider, suggestedQuestions } from "@/lib/ask";
import type { AskSource, ChatMessage } from "@/lib/ask";

type Message = ChatMessage & { id: number; sources?: AskSource[]; isError?: boolean };

const isLive = askProvider.mode === "live";

function SourceLink({ source }: { source: AskSource }) {
  const classes =
    "inline-flex items-center gap-1.5 rounded-full border border-brand-line bg-white px-3 py-1.5 text-xs font-semibold text-brand-ink transition hover:border-brand-purple/40 hover:text-brand-purple";
  if (source.href.startsWith("/")) {
    return (
      <Link href={source.href} className={classes}>
        {source.title}
      </Link>
    );
  }
  return (
    <a href={source.href} target="_blank" rel="noopener noreferrer" className={classes}>
      {source.title}
      <ExternalLink className="h-3 w-3" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export default function AskBhaiChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const nextId = useRef(1);
  const endRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const messagesRef = useRef<Message[]>([]);
  const didAutoAsk = useRef(false);

  useEffect(() => {
    messagesRef.current = messages;
    if (messages.length > 0) endRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [messages]);

  const send = useCallback(async (text: string) => {
    const question = text.trim();
    if (!question || abortRef.current) return;

    const userMessage: Message = { id: nextId.current++, role: "user", content: question };
    const history = [...messagesRef.current, userMessage];
    setMessages(history);
    setInput("");
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const response = await askProvider.ask(
        history.filter((m) => !m.isError).map(({ role, content }) => ({ role, content })),
        controller.signal,
      );
      setMessages((m) => [
        ...m,
        { id: nextId.current++, role: "assistant", content: response.answer, sources: response.sources },
      ]);
    } catch {
      if (controller.signal.aborted) return;
      setMessages((m) => [
        ...m,
        {
          id: nextId.current++,
          role: "assistant",
          isError: true,
          content:
            "Sorry, I couldn't get an answer just now. Please try again in a moment, or browse the Learn section in the meantime.",
          sources: [{ title: "Browse Learn", href: "/learn/" }],
        },
      ]);
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
        setLoading(false);
      }
    }
  }, []);

  // Links such as /ask/?q=... start the conversation with that question.
  useEffect(() => {
    if (didAutoAsk.current) return;
    didAutoAsk.current = true;
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) void send(q.slice(0, 500));
  }, [send]);

  const reset = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setMessages([]);
    setLoading(false);
  };

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div
        role="note"
        className="flex gap-3 rounded-2xl border border-brand-line bg-white px-4 py-3 text-sm leading-6 text-brand-muted"
      >
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-purple" aria-hidden="true" />
        {isLive ? (
          <p>
            <span className="font-semibold text-brand-ink">Live mode. </span>
            Answers come from an AI service. AI can make mistakes, so check anything important.
          </p>
        ) : (
          <p>
            <span className="font-semibold text-brand-ink">Demo mode. </span>
            Bhai answers from built-in notes on the core Learn topics. This is not a live AI model yet,
            so questions outside those topics won&apos;t get a real answer.
          </p>
        )}
      </div>

      <div className="mt-4 overflow-hidden rounded-[2rem] border border-brand-line bg-white shadow-[0_24px_80px_rgba(30,48,54,0.08)]">
        <div
          role="log"
          aria-live="polite"
          aria-label="Conversation with Bhai"
          className="max-h-[32rem] min-h-[18rem] space-y-5 overflow-y-auto p-4 sm:p-7"
        >
          {messages.length === 0 && (
            <div>
              <h2 className="text-xl font-semibold text-brand-ink">What would you like to understand?</h2>
              <p className="mt-2 text-sm leading-6 text-brand-muted">
                Ask in everyday language. No question is too basic. Or start with one of these:
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {suggestedQuestions.map((q) => (
                  <li key={q}>
                    <button
                      type="button"
                      onClick={() => void send(q)}
                      className="rounded-full border border-brand-line bg-brand-paper px-4 py-2 text-left text-sm font-medium text-brand-ink transition hover:border-brand-purple/40 hover:text-brand-purple"
                    >
                      {q}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {messages.map((m) => (
            <div key={m.id} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
              <div
                className={`max-w-[96%] rounded-2xl px-4 py-3 text-sm leading-6 sm:max-w-[90%] sm:text-base sm:leading-7 ${
                  m.role === "user"
                    ? "rounded-br-md bg-brand-ink text-white"
                    : m.isError
                      ? "rounded-bl-md border border-red-200 bg-red-50 text-red-800"
                      : "rounded-bl-md bg-brand-paper text-brand-ink"
                }`}
              >
                <span className="sr-only">{m.role === "user" ? "You: " : "Bhai: "}</span>
                <p className="whitespace-pre-wrap">{m.content}</p>
                {m.sources && m.sources.length > 0 && (
                  <div className="mt-3 border-t border-brand-line/70 pt-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-muted">
                      Keep learning
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {m.sources.map((s) => (
                        <li key={s.href}>
                          <SourceLink source={s} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-bl-md bg-brand-paper px-4 py-3 text-sm text-brand-muted">
                Bhai is thinking…
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void send(input);
          }}
          className="border-t border-brand-line bg-brand-paper/60 p-4 sm:p-5"
        >
          <label htmlFor="ask-input" className="sr-only">
            Your question for Bhai
          </label>
          <div className="flex items-end gap-3">
            <textarea
              id="ask-input"
              rows={2}
              maxLength={500}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void send(input);
                }
              }}
              placeholder="Ask anything about AI…"
              className="min-h-[3.25rem] flex-1 resize-none rounded-2xl border border-brand-line bg-white px-4 py-3 text-brand-ink outline-none transition placeholder:text-brand-muted/70 focus:border-brand-purple focus:ring-4 focus:ring-brand-purple/10"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send question"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-purple text-white transition hover:bg-brand-purple-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ArrowUp className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-brand-muted">
            <span>Enter to send, Shift+Enter for a new line.</span>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 font-semibold text-brand-muted transition hover:text-brand-purple"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Clear chat
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
