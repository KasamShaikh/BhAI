import { ArrowDownRight, Compass, Hammer, MessageCircle } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Compass,
    title: "Bring your curiosity",
    description:
      "Choose a question, a skill, or an idea you want to explore. There is no wrong place to begin.",
  },
  {
    number: "02",
    icon: Hammer,
    title: "Learn by trying",
    description:
      "Work through clear explanations and practical examples. Small experiments make new ideas stick.",
  },
  {
    number: "03",
    icon: MessageCircle,
    title: "Ask, share, repeat",
    description:
      "When you get stuck, ask Bhai. Share what you made, then take the next step with more confidence.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-purple">
            A simple way forward
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-ink sm:text-5xl">
            Progress, one{" "}
            <span className="text-brand-muted">real step at a time.</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-4 md:mt-14 md:grid-cols-3">
          {steps.map((step, index) => (
            <article
              key={step.number}
              className={`relative rounded-3xl p-6 sm:p-8 ${
                index === 1 ? "bg-brand-ink text-white" : "border border-brand-line bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-sm font-semibold ${index === 1 ? "text-white/55" : "text-brand-muted"}`}>
                  {step.number}
                </span>
                <step.icon className={`h-5 w-5 ${index === 1 ? "text-brand-orange-light" : "text-brand-purple"}`} />
              </div>
              <h3 className={`mt-10 text-xl font-semibold ${index === 1 ? "text-white" : "text-brand-ink"}`}>
                {step.title}
              </h3>
              <p className={`mt-3 text-sm leading-6 ${index === 1 ? "text-white/70" : "text-brand-muted"}`}>
                {step.description}
              </p>
              {index < steps.length - 1 && (
                <ArrowDownRight className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 text-brand-orange md:block" />
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
