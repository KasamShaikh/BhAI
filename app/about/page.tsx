import { BookOpenText, Building2, Cloud, Mic, Users } from "lucide-react";
import { ButtonLink, Eyebrow, PageHero, SectionHeading } from "@/components/ui";
import SocialLinks from "@/components/SocialLinks";
import { assetPath } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Bhai.AI",
  description:
    "Bhai.AI exists to make artificial intelligence easier to understand and more practical to use. Meet the philosophy behind the platform and its founder, Kasam Shaikh.",
  path: "/about/",
});

const principles = [
  {
    title: "Plain language first",
    body: "If an idea can be explained without jargon, it should be. Technical depth is there when you want it.",
  },
  {
    title: "Practical over theoretical",
    body: "Understanding sticks when you use it. Lessons lead to things you can try and projects you can build.",
  },
  {
    title: "Honest about limits",
    body: "AI makes mistakes and so does this site. Bhai says what is a demo, what is an outline and what is not ready yet.",
  },
  {
    title: "Room for everyone",
    body: "Beginners, business users, architects and developers all start somewhere. No question is too basic.",
  },
];

const experience = [
  {
    icon: Cloud,
    title: "Microsoft Azure and AI",
    body: "Working with cloud and AI platforms to turn ideas into solutions organisations can run.",
  },
  {
    icon: Building2,
    title: "Generative and enterprise AI",
    body: "Helping teams move from experiments to secure, practical generative AI solutions.",
  },
  {
    icon: BookOpenText,
    title: "Technical writing and publishing",
    body: "Explaining complex technology in clear, usable writing.",
  },
  {
    icon: Mic,
    title: "AI education and speaking",
    body: "Sharing AI knowledge with audiences around the world.",
  },
  {
    icon: Users,
    title: "Community building",
    body: "Bringing learners and practitioners together to share what works.",
  },
];

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="About"
        title="AI that makes sense to everyone."
        description="Bhai.AI is a friendly place to understand artificial intelligence, explore new tools, build practical projects and develop skills for the AI era."
      />

      <section aria-labelledby="philosophy" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="rounded-[2rem] bg-brand-ink px-6 py-12 text-center sm:px-12 sm:py-16">
            <h2 id="philosophy" className="sr-only">
              Our philosophy
            </h2>
            <blockquote className="mx-auto max-w-3xl text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl">
              “AI should not feel complicated or inaccessible. Bhai.AI exists to make artificial
              intelligence easier to understand and more practical to use.”
            </blockquote>
          </div>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p) => (
              <li key={p.title} className="rounded-3xl border border-brand-line bg-white p-6">
                <h3 className="font-semibold text-brand-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-6 text-brand-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="founder" className="border-t border-brand-line bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Eyebrow>Founder</Eyebrow>
            <img
              src={assetPath("/kasam-shaikh.jpg")}
              alt="Portrait of Kasam Shaikh"
              width={480}
              height={480}
              className="mt-5 h-32 w-32 rounded-full border border-brand-line object-cover shadow-md"
            />
            <h2 id="founder" className="mt-5 text-3xl font-semibold tracking-tight text-brand-ink">
              Kasam Shaikh
            </h2>
            <p className="mt-2 text-base leading-7 text-brand-muted">
              Enterprise Solution Engineer – Cloud and AI | Author | Global AI Speaker | Community
              Leader
            </p>
            <div className="mt-6">
              <SocialLinks />
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Background"
              title="Where the ideas come from."
              description="Bhai.AI draws on hands-on work across cloud, AI and community. The platform is about you and your learning, not the founder."
            />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {experience.map((e) => (
                <li key={e.title} className="rounded-2xl border border-brand-line bg-brand-paper p-5">
                  <e.icon className="h-5 w-5 text-brand-purple" aria-hidden="true" />
                  <h3 className="mt-3 font-semibold text-brand-ink">{e.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-brand-muted">{e.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-cta" className="px-5 py-20 text-center sm:px-8">
        <h2 id="about-cta" className="text-3xl font-semibold tracking-tight text-brand-ink">
          Have feedback, an idea or a collaboration in mind?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-brand-muted">
          Bhai.AI grows with the people who use it. Share what would help you most.
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonLink href="/contact/">Contact Bhai</ButtonLink>
        </div>
      </section>
    </main>
  );
}
