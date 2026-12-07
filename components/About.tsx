import { Heart, MessageCircle, Sparkles } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div className="relative">
          <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full bg-brand-lilac blur-2xl" />
          <div className="relative rounded-[2rem] bg-brand-paper p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-brand-purple">
                THE BHAI WAY
              </span>
              <Sparkles className="h-5 w-5 text-brand-orange" />
            </div>
            <div className="my-10 flex flex-col items-center text-center">
              <img
                src={`${process.env.NEXT_PUBLIC_BASE_PATH}/logo.svg`}
                alt="Bhai"
                width={112}
                height={112}
                className="h-24 w-24 rounded-full object-cover shadow-md"
              />
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-brand-ink">
                Learn it. Try it. Make it yours.
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-brand-muted">
                A little curiosity can turn into a skill you use every day.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["Understand", "Experiment", "Build"].map((item, index) => (
                <div
                  key={item}
                  className={`rounded-2xl px-2 py-3 text-center text-xs font-semibold sm:px-3 sm:text-sm ${
                    index === 1
                      ? "bg-brand-purple text-white"
                      : "bg-white text-brand-ink"
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -bottom-5 -right-3 flex items-center gap-2 rounded-2xl border border-brand-line bg-white px-4 py-3 text-sm font-medium text-brand-ink shadow-lg sm:-right-6">
            <Heart className="h-4 w-4 fill-brand-orange text-brand-orange" />
            No question is too basic
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-purple">
            Why Bhai
          </p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-brand-ink sm:text-5xl">
            AI moves fast.
            <span className="block text-brand-muted">Learning can feel human.</span>
          </h2>
          <div className="mt-6 space-y-4 text-base leading-7 text-brand-muted sm:text-lg sm:leading-8">
            <p>
              New tools and big claims can make AI feel harder than it needs to
              be. Bhai helps you slow things down, ask the basic questions, and
              focus on what matters.
            </p>
            <p>
              We believe the best way to understand AI is to try it: start with
              a clear explanation, make something small, and learn from what
              happens.
            </p>
          </div>
          <div className="mt-8 flex items-start gap-4 rounded-2xl border border-brand-line bg-brand-paper p-5">
            <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-purple" />
            <p className="text-sm font-medium leading-6 text-brand-ink sm:text-base">
              “You don’t need to have it all figured out. We can start with one
              good question.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
