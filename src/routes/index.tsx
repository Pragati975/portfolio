import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Statement } from "@/components/site/Statement";
import { Stats } from "@/components/site/Stats";
import { FeaturedWork } from "@/components/site/FeaturedWork";
import { Lab } from "@/components/site/Lab";
import { Skills } from "@/components/site/Skills";
import { Timeline } from "@/components/site/Timeline";
import { About } from "@/components/site/About";
import { GitHubSection } from "@/components/site/GitHubSection";
import { Achievements } from "@/components/site/Achievements";
import { Contact, Footer } from "@/components/site/Contact";
import { CustomCursor } from "@/components/site/CustomCursor";
import { SmoothScroll } from "@/components/site/SmoothScroll";

const TITLE = "Pragati Rani Gouda — Computer Science Engineer & Developer";
const DESC =
  "Portfolio of Pragati Rani Gouda — Computer Science Engineering student building Android applications, software projects, and technology-driven solutions.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <SmoothScroll />
      <CustomCursor />
      <Nav />
      <main>
        <Hero />
        <Statement />
        <Stats />
        <FeaturedWork />
        <Lab />
        <Skills />
        <Timeline />
        <About />
        <Achievements />
        <GitHubSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
