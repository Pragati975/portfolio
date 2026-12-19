import { ArrowUpRight, Clock3 } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { BLOG_POSTS } from "@/lib/blog-data";
import { Footer } from "@/components/site/Contact";
import { Nav } from "@/components/site/Nav";
import { CustomCursor } from "@/components/site/CustomCursor";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { DisplayLines, SectionLabel } from "@/components/site/primitives";

const TITLE = "Build Notes — Pragati Rani Gouda";
const DESC = "Android project notes and learning reflections from Pragati Rani Gouda.";

export const Route = createFileRoute("/blog/")({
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
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <>
      <SmoothScroll />
      <CustomCursor />
      <Nav />
      <main className="mx-auto max-w-[1200px] px-5 pb-24 pt-36 sm:px-8">
        <SectionLabel>FIELD NOTES / 001</SectionLabel>
        <DisplayLines lines={["BUILD NOTES", "FROM THE LOOP"]} className="mt-8 text-[clamp(3rem,11vw,9rem)]" />
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Android projects, engineering lessons and the honest middle part between a first build and a better one.
        </p>

        <div className="mt-20 grid gap-5 md:grid-cols-3">
          {BLOG_POSTS.map((post, index) => (
            <article key={post.slug} className="flex min-h-[360px] flex-col border-t border-border pt-5">
              <div className="flex items-center justify-between label-mono text-[9px] text-muted-foreground">
                <span>0{index + 1}</span>
                <span className="text-primary">{post.label}</span>
              </div>
              <h2 className="display mt-8 text-4xl leading-[0.95]">{post.title}</h2>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
              <div className="mt-auto flex items-center justify-between gap-3 pt-8 label-mono text-[9px] text-muted-foreground">
                <span className="inline-flex items-center gap-2"><Clock3 className="h-3.5 w-3.5 text-primary" /> {post.readTime}</span>
                <Link to="/blog/$slug" params={{ slug: post.slug }} className="inline-flex items-center gap-1 text-primary hover:text-foreground">
                  READ <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}