import Hero from "@/components/home/Hero";
import Overview from "@/components/home/Overview";
import Pillars from "@/components/home/Pillars";
import PathsPreview from "@/components/home/PathsPreview";
import AskCta from "@/components/home/AskCta";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Overview />
      <Pillars />
      <PathsPreview />
      <AskCta />
    </main>
  );
}
