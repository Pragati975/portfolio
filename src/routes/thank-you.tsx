import { ArrowUpRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Footer } from "@/components/site/Contact";
import { Nav } from "@/components/site/Nav";
import { CustomCursor } from "@/components/site/CustomCursor";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { DisplayLines, SectionLabel } from "@/components/site/primitives";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: "Thank You — Pragati Rani Gouda" },
      { name: "description", content: "Thank you for contacting Pragati Rani Gouda." },
      { property: "og:title", content: "Thank You — Pragati Rani Gouda" },
      { property: "og:description", content: "Your enquiry has been prepared for Pragati Rani Gouda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ThankYou,
});

function ThankYou() {
  return (
    <>
      <SmoothScroll />
      <CustomCursor />
      <Nav />
      <main className="mx-auto flex min-h-[70vh] max-w-[1000px] flex-col justify-center px-5 py-36 sm:px-8">
        <SectionLabel>MESSAGE / RECEIVED</SectionLabel>
        <DisplayLines lines={["THANK YOU.", "KEEP BUILDING."]} className="mt-8 text-[clamp(3rem,10vw,8rem)]" />
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">Your email app should now contain the prepared enquiry. Send it to finish the handoff.</p>
        <Link to="/" className="mt-10 inline-flex w-fit items-center gap-2 label-mono text-primary hover:text-foreground">RETURN TO PORTFOLIO <ArrowUpRight className="h-3.5 w-3.5" /></Link>
      </main>
      <Footer />
    </>
  );
}