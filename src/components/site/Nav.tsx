import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import resumeAsset from "@/assets/pragati-gouda-resume.pdf.asset.json";
import { LINKS } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { label: "WORK", href: "/#work" },
  { label: "ABOUT", href: "/#about" },
  { label: "EXPERIENCE", href: "/#experience" },
  { label: "CONTACT", href: "/#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 60));

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[100] px-4 pt-4 sm:px-6">
        <motion.nav
          aria-label="Main"
          animate={{
            backgroundColor: scrolled ? "color-mix(in oklab, var(--surface) 70%, transparent)" : "rgba(0,0,0,0)",
            borderColor: scrolled ? "var(--border)" : "rgba(0,0,0,0)",
            backdropFilter: scrolled ? "blur(18px)" : "blur(0px)",
            paddingTop: scrolled ? 10 : 16,
            paddingBottom: scrolled ? 10 : 16,
            marginInline: scrolled ? "auto" : "0px",
            maxWidth: scrolled ? 1120 : 1440,
          }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex items-center justify-between rounded-full border px-4 sm:px-6"
        >
          <a href="#top" className="label-mono text-foreground">
            PRAGATI<span className="text-primary">.RG</span>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {SECTIONS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="label-mono text-muted-foreground transition-colors hover:text-foreground"
              >
                {s.label}
              </a>
            ))}
            <a href="/blog" className="label-mono text-muted-foreground transition-colors hover:text-foreground">
              BLOG
            </a>
            <span className="h-4 w-px bg-border" />
            <a
              href={LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="label-mono inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-primary"
            >
              GITHUB <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="label-mono inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-primary"
            >
              LINKEDIN <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={resumeAsset.url}
              target="_blank"
              rel="noreferrer"
              className="label-mono inline-flex items-center gap-1 text-primary transition-colors hover:text-foreground"
            >
              RESUME <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-2 label-mono text-muted-foreground lg:inline-flex">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              OPEN TO OPPORTUNITIES
            </span>
            <button
              className="md:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[200] grain bg-background md:hidden"
          >
            <div className="flex items-center justify-between px-5 py-6">
              <span className="label-mono">
                PRAGATI<span className="text-primary">.RG</span>
              </span>
              <button aria-label="Close menu" onClick={() => setOpen(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="flex flex-col gap-2 px-5 pt-8" aria-label="Mobile">
              {SECTIONS.map((s, i) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  onClick={() => setOpen(false)}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className={cn("display text-6xl text-foreground")}
                >
                  {s.label}
                </motion.a>
              ))}
              <motion.a
                href="/blog"
                onClick={() => setOpen(false)}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 + SECTIONS.length * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className={cn("display text-6xl text-foreground")}
              >
                BLOG
              </motion.a>
              <div className="mt-10 flex flex-col gap-3">
                <a href={LINKS.github} target="_blank" rel="noreferrer" className="label-mono text-primary">
                  GITHUB ↗
                </a>
                <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="label-mono text-primary">
                  LINKEDIN ↗
                </a>
                <a href={resumeAsset.url} target="_blank" rel="noreferrer" className="label-mono text-primary">
                  RESUME ↗
                </a>
                <span className="label-mono text-muted-foreground">● OPEN TO OPPORTUNITIES</span>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}