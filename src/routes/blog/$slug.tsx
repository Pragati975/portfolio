import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { getBlogPost } from "@/lib/blog-data";
import { Footer } from "@/components/site/Contact";
import { Nav } from "@/components/site/Nav";
import { CustomCursor } from "@/components/site/CustomCursor";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { SectionLabel } from "@/components/site/primitives";

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => {
    const post = getBlogPost(params.slug);
    const title = post ? `${post.title} — Pragati Rani Gouda` : "Build note unavailable — Pragati Rani Gouda";
    const description = post?.excerpt ?? "This build note is not available.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(post ? [] : [{ name: "robots", content: "noindex" }]),
      ],
      links: [{ rel: "canonical", href: `/blog/${params.slug}` }],
    };
  },
  component: BlogPostPage,
});

function BlogPostPage() {
  const { slug } = Route.useParams();
  const post = getBlogPost(slug);

  if (!post) {
    return (
      <main className="mx-auto max-w-[900px] px-5 pb-24 pt-36 sm:px-8">
        <Link to="/blog" className="label-mono text-primary">BACK TO BUILD NOTES</Link>
        <h1 className="display mt-12 text-6xl">NOTE NOT FOUND</h1>
      </main>
    );
  }

  return (
    <>
      <SmoothScroll />
      <CustomCursor />
      <Nav />
      <main className="mx-auto max-w-[900px] px-5 pb-24 pt-36 sm:px-8">
        <Link to="/blog" className="inline-flex items-center gap-2 label-mono text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-3.5 w-3.5" /> BACK TO BUILD NOTES
        </Link>
        <div className="mt-14 border-t border-border pt-6">
          <SectionLabel>{post.label}</SectionLabel>
          <h1 className="display mt-7 text-[clamp(3rem,9vw,7rem)]">{post.title}</h1>
          <div className="mt-6 flex flex-wrap gap-2 label-mono text-[9px] text-muted-foreground">
            <span>{post.readTime}</span>
            {post.tags.map((tag) => <span key={tag} className="border-l border-border pl-2 text-primary">{tag}</span>)}
          </div>
        </div>
        <article className="mt-16 space-y-7 text-lg leading-relaxed text-muted-foreground">
          {post.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </article>
        <Link to="/contact" className="mt-16 inline-flex items-center gap-2 border-t border-border pt-5 label-mono text-primary hover:text-foreground">
          HAVE A PROJECT IN MIND? <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </main>
      <Footer />
    </>
  );
}