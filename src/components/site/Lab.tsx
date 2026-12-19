import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { SectionLabel } from "./primitives";
import { LAB_PROJECTS, type Category } from "@/lib/portfolio-data";

const FILTERS: ("ALL" | Category)[] = [
  "ALL",
  "ANDROID",
  "WEB",
  "AI / ML",
  "HACKATHON",
  "EXPERIMENTS",
];

const FEATURED = [
  {
    name: "RAKSHAK",
    description: "AI-powered situational awareness system built for Smart India Hackathon 2025.",
    tech: ["Android", "Kotlin", "AI/ML"],
    year: "2025",
    categories: ["AI / ML", "HACKATHON", "ANDROID"] as Category[],
    link: "https://github.com/Pragati975/sih_dashboard.git",
  },
  {
    name: "TaskFlow",
    description: "Modern Android productivity app — groups, subtasks, reminders and repeats.",
    tech: ["Kotlin", "Jetpack Compose", "Hilt"],
    year: "2025",
    categories: ["ANDROID"] as Category[],
    link: "https://github.com/Pragati975/TaskFlow2.git",
  },
  {
    name: "PMEC EventVerse",
    description: "Role-based campus event management app with QR check-in and Firebase backend.",
    tech: ["Kotlin", "Jetpack Compose", "Firebase"],
    year: "2026",
    categories: ["ANDROID"] as Category[],
    link: "https://github.com/Pragati975/pmec-eventverse-android.git",
  },
];

const ALL = [...FEATURED, ...LAB_PROJECTS];

export function Lab() {
  const [filter, setFilter] = useState<"ALL" | Category>("ALL");
  const scroller = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0 });

  const items = ALL.filter((p) => filter === "ALL" || p.categories.includes(filter));

  return (
    <section className="py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <SectionLabel>LAB / EXPERIMENTS</SectionLabel>
        <h2 className="display mt-6 text-[clamp(2.2rem,7vw,5.5rem)]">LAB / EXPERIMENTS</h2>
        <p className="mt-4 max-w-lg text-muted-foreground">
          Smaller builds, coursework and side experiments. Drag to explore.
        </p>

        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Project filters">
          {FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`relative rounded-full border px-4 py-2 label-mono transition-colors ${
                filter === f
                  ? "border-primary/60 text-primary-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {filter === f && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
      </div>

      <div
        ref={scroller}
        data-cursor="drag"
        className="hide-scrollbar mt-10 flex cursor-grab gap-5 overflow-x-auto px-5 pb-6 active:cursor-grabbing sm:px-8"
        onPointerDown={(e) => {
          if (!scroller.current) return;
          drag.current = { down: true, x: e.clientX, left: scroller.current.scrollLeft };
        }}
        onPointerMove={(e) => {
          if (!drag.current.down || !scroller.current) return;
          scroller.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
        }}
        onPointerUp={() => (drag.current.down = false)}
        onPointerLeave={() => (drag.current.down = false)}
      >
        <AnimatePresence mode="popLayout">
          {items.map((p) => (
            <motion.article
              key={p.name}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="group relative w-[290px] shrink-0 select-none rounded-sm border border-border bg-surface p-6 transition-colors hover:border-primary/50 sm:w-[340px]"
            >
              <div className="flex items-center justify-between label-mono text-[10px] text-muted-foreground">
                <span>{p.year}</span>
                <span className="text-primary">{p.categories[0]}</span>
              </div>
              <h3 className="display mt-6 text-3xl">{p.name}</h3>
              <p className="mt-3 min-h-[64px] text-sm leading-relaxed text-muted-foreground">
                {p.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border px-2.5 py-1 label-mono text-[9px] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 label-mono text-[9px] text-muted-foreground/70">
                {p.link ? (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-primary transition-colors hover:text-foreground"
                  >
                    VIEW REPOSITORY <span aria-hidden>↗</span>
                  </a>
                ) : (
                  "REPO LINK — COMING SOON"
                )}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
