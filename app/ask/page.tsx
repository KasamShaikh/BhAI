import { PageHero } from "@/components/ui";
import AskBhaiChat from "@/components/ask/AskBhaiChat";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Ask Bhai",
  description:
    "Ask questions about AI in everyday language, get simple explanations with examples, and find the right lesson to read next.",
  path: "/ask/",
});

export default function AskPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Ask Bhai"
        title="Ask. Understand. Move on to the next step."
        description="Questions about AI, answered in plain language with examples and links to the right lesson."
      />
      <section aria-label="Chat with Bhai" className="px-3 py-10 sm:px-8 sm:py-16">
        <AskBhaiChat />
      </section>
    </main>
  );
}
