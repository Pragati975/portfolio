import { ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { LINKS } from "@/lib/portfolio-data";
import { DisplayLines, Magnetic } from "./primitives";

export function Contact() {
  return (
    <section id="contact" className="relative grain overflow-hidden border-t border-border">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(70% 60% at 50% 100%, color-mix(in oklab, var(--primary) 16%, transparent), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-[1440px] px-5 py-32 sm:px-8 sm:py-44">
        <DisplayLines
          lines={["HAVE AN IDEA?", "LET'S BUILD IT."]}
          className="text-[clamp(2.6rem,11vw,9rem)]"
        />
        <p className="mt-8 max-w-xl text-lg text-muted-foreground">
          Open to internships, collaborations, hackathons, and interesting engineering
          opportunities.
        </p>
        <div className="mt-12 flex flex-wrap gap-4">
          <Magnetic>
            <a
              href={LINKS.email}
              aria-label="Email Pragati at pragatigouda44@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 label-mono text-primary-foreground transition-shadow hover:glow-primary"
            >
              <Mail className="h-4 w-4" /> EMAIL ME
            </a>
          </Magnetic>
          <Magnetic>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-4 label-mono transition-colors hover:border-primary/60 hover:text-primary"
            >
              FULL CONTACT PAGE <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Magnetic>
          <Magnetic>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-4 label-mono transition-colors hover:border-primary/60 hover:text-primary"
            >
              <Linkedin className="h-4 w-4" /> LINKEDIN <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-4 label-mono transition-colors hover:border-primary/60 hover:text-primary"
            >
              <Github className="h-4 w-4" /> GITHUB <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </Magnetic>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1440px] flex-wrap gap-5 px-5 pb-10 label-mono text-[10px] text-muted-foreground sm:px-8">
        <a href="tel:+919348644006" className="inline-flex items-center gap-2 hover:text-primary">
          <Phone className="h-3.5 w-3.5" /> +91 93486 44006
        </a>
        <Link to="/blog" className="inline-flex items-center gap-2 hover:text-primary">
          BUILD NOTES <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-8 px-5 py-12 sm:px-8">
        <div>
          <div className="display text-3xl">
            PRAGATI<span className="text-primary">.RG</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Built with curiosity, caffeine &amp; questionable debugging decisions.
          </p>
          <p className="mt-2 label-mono text-[9px] text-muted-foreground/70">
            © 2026 Pragati Rani Gouda
          </p>
        </div>
        <div className="flex gap-6">
          <a
            href={LINKS.github}
            target="_blank"
            rel="noreferrer"
            className="label-mono text-muted-foreground hover:text-primary"
          >
            GitHub
          </a>
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
            className="label-mono text-muted-foreground hover:text-primary"
          >
            LinkedIn
          </a>
          <a href={LINKS.email} className="label-mono text-muted-foreground hover:text-primary">
            Email
          </a>
          <Link to="/contact" className="label-mono text-muted-foreground hover:text-primary">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
