import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Contact";
import { CustomCursor } from "@/components/site/CustomCursor";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { DisplayLines, Reveal, SectionLabel } from "@/components/site/primitives";
import caseStudyAsset from "@/assets/rakshak-case-study.pdf.asset.json";

const TITLE = "RAKSHAK Case Study — Pragati Rani Gouda";
const DESC =
  "Case study of RAKSHAK (SIH25135), an AI-powered situational awareness system built for Smart India Hackathon 2025 — problem, concept, architecture and contribution.";

export const Route = createFileRoute("/work/rakshak")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RakshakCaseStudy,
});

const SECTIONS = [
  {
    n: "01",
    t: "PROBLEM",
    body: [
      "Smart India Hackathon 2025 problem statement SIH25135 asked for better situational awareness in high-risk environments, where information arrives from scattered sources and decisions have to be made fast.",
      "The core difficulty: raw signals are plentiful, but a clear, current picture of what is happening — and where — usually is not.",
    ],
  },
  {
    n: "02",
    t: "CONCEPT",
    body: [
      "RAKSHAK was designed as a single surface that aggregates incoming information onto a map-driven view, so a responder can read the situation instead of reading logs.",
      "The guiding rule: every screen answers what is happening, where, and what to do next.",
    ],
  },
  {
    n: "03",
    t: "SOLUTION",
    body: [
      "A mobile-first client presenting zones, markers and status indicators, with alerting and reporting flows layered on top of a shared data model.",
      "Interface language was kept deliberately restrained — high contrast, minimal chrome, quick scanning.",
    ],
  },
  {
    n: "04",
    t: "ARCHITECTURE",
    body: [
      "Android client → application/service layer → shared data store, with the analysis pieces kept behind a defined interface so the client stays independent of the model implementation.",
      "State was modelled unidirectionally so the UI always renders from a single source of truth.",
    ],
  },
  {
    n: "05",
    t: "MY CONTRIBUTION",
    body: [
      "This was a team project. My work concentrated on the Android side: screen structure, UI implementation, state and data flow between the client and the backing services, plus presentation of the prototype.",
      "Model/AI components and backend services were built with and by teammates; those parts are their work, not mine.",
    ],
  },
  {
    n: "06",
    t: "TECHNOLOGY",
    body: [
      "Android, Kotlin, Jetpack, maps and location APIs, Firebase, and Git for collaboration across the team.",
    ],
  },
  {
    n: "07",
    t: "CHALLENGES",
    body: [
      "Keeping a dense, information-heavy interface readable on a phone screen.",
      "Coordinating quickly-changing interfaces between the client and the rest of the team during a hackathon timeline.",
    ],
  },
  {
    n: "08",
    t: "LEARNINGS",
    body: [
      "Constraints are a design tool: cutting scope early made the demo sharper.",
      "Clear module boundaries let a team of students work in parallel without stepping on each other.",
      "Presenting the work is part of the work — the Grand Finale round rewarded clarity as much as code.",
    ],
  },
];

function RakshakCaseStudy() {
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const sections = SECTIONS.map((section) => document.getElementById(`case-${section.n}`)).filter(
      (section): section is HTMLElement => section !== null,
    );
    const updateProgress = () => {
      const threshold = window.innerHeight * 0.35;
      let current = 0;
      sections.forEach((section, index) => {
        if (section.getBoundingClientRect().top <= threshold) current = index;
      });
      setActiveSection(current);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) {
          const nextIndex = sections.indexOf(visible.target as HTMLElement);
          if (nextIndex >= 0) setActiveSection(nextIndex);
        }
      },
      { rootMargin: "-18% 0px -62%", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
    };
  }, []);

  const nextSection = SECTIONS[Math.min(activeSection + 1, SECTIONS.length - 1)] ?? {
    n: "01",
    t: "PROBLEM",
  };

  return (
    <>
      <SmoothScroll />
      <CustomCursor />
      <Nav />
      <main className="mx-auto max-w-[1100px] px-5 pb-24 pt-36 sm:px-8">
        <Link
          to="/"
          hash="work"
          className="inline-flex items-center gap-2 label-mono text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> BACK TO SELECTED WORK
        </Link>

        <div className="mt-10 flex flex-wrap gap-3">
          <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 label-mono text-[9px] text-primary">
            SMART INDIA HACKATHON 2025
          </span>
          <span className="rounded-full border border-border px-3 py-1 label-mono text-[9px] text-muted-foreground">
            SIH25135
          </span>
          <span className="rounded-full border border-border px-3 py-1 label-mono text-[9px] text-muted-foreground">
            GRAND FINALE
          </span>
          <span className="rounded-full border border-border px-3 py-1 label-mono text-[9px] text-muted-foreground">
            3RD — INTERNAL SIH HACKATHON
          </span>
        </div>

        <div className="mt-8">
          <h1 className="sr-only">RAKSHAK — AI-powered situational awareness system case study</h1>
          <div aria-hidden>
            <DisplayLines lines={["RAKSHAK"]} className="text-[clamp(3rem,14vw,10rem)]" />
          </div>
        </div>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          AI-powered situational awareness system — a team project taken from problem statement to
          the SIH 2025 Grand Finale.
        </p>

        <div className="no-print mt-8 flex flex-wrap gap-3">
          <a
            href={caseStudyAsset.url}
            download
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 label-mono text-primary-foreground hover:glow-primary"
          >
            <Download className="h-4 w-4" /> DOWNLOAD PDF
          </a>
          <a
            href="https://github.com/Pragati975/sih_dashboard.git"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 label-mono text-muted-foreground hover:border-primary/60 hover:text-primary"
          >
            SOURCE REPOSITORY <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-20 space-y-16">
          {SECTIONS.map((s) => (
            <Reveal key={s.n}>
              <article
                id={`case-${s.n}`}
                className="grid scroll-mt-28 gap-6 border-t border-border pt-8 sm:grid-cols-[120px_1fr]"
              >
                <div>
                  <SectionLabel>{s.n}</SectionLabel>
                </div>
                <div>
                  <h2 className="display text-[clamp(1.8rem,4.5vw,3.2rem)]">{s.t}</h2>
                  <div className="mt-4 space-y-4 text-muted-foreground">
                    {s.body.map((p) => (
                      <p key={p} className="leading-relaxed">
                        {p}
                      </p>
                    ))}
                  </div>
                  {s.n === "04" && <ArchitectureDiagram />}
                  {s.n === "05" && <ContributionCode />}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-16 border-t border-border pt-6 label-mono text-[10px] text-muted-foreground">
          No metrics, users or features are claimed beyond what was actually built during the
          hackathon.
        </p>
      </main>
      <aside
        aria-label="Case study section progress"
        className="fixed bottom-4 left-4 right-4 z-50 border border-border bg-surface/90 p-3 backdrop-blur-md sm:bottom-auto sm:left-auto sm:right-6 sm:top-1/2 sm:w-52 sm:-translate-y-1/2"
      >
        <div className="flex items-center justify-between label-mono text-[9px] text-muted-foreground">
          <span>CASE STUDY PROGRESS</span>
          <span className="text-primary">
            0{activeSection + 1}/0{SECTIONS.length}
          </span>
        </div>
        <div className="mt-3 h-1 overflow-hidden bg-border">
          <div
            className="h-full origin-left bg-primary transition-transform duration-500"
            style={{ transform: `scaleX(${(activeSection + 1) / SECTIONS.length})` }}
          />
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 label-mono text-[9px]">
          <span className="text-muted-foreground">NEXT</span>
          <a
            href={`#case-${nextSection.n}`}
            className="truncate text-right text-primary hover:text-foreground"
          >
            {nextSection.n} / {nextSection.t}
          </a>
        </div>
      </aside>
      <Footer />
    </>
  );
}

function ArchitectureDiagram() {
  return (
    <figure className="mt-8 border border-border bg-surface p-5 sm:p-7">
      <figcaption className="label-mono text-[9px] text-primary">DOCUMENTED ARCHITECTURE / HIGH LEVEL</figcaption>
      <div className="mt-6 grid items-center gap-3 text-center sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <div className="border border-primary/40 px-3 py-5 label-mono text-[10px] text-foreground">ANDROID CLIENT</div>
        <span className="label-mono text-primary">→</span>
        <div className="border border-border px-3 py-5 label-mono text-[10px] text-foreground">SERVICE LAYER</div>
        <span className="label-mono text-primary">→</span>
        <div className="border border-border px-3 py-5 label-mono text-[10px] text-foreground">SHARED DATA STORE</div>
      </div>
      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">This is a high-level reconstruction from the documented project description, not an exported system diagram.</p>
    </figure>
  );
}

function ContributionCode() {
  return (
    <figure className="mt-8 border border-border bg-[color-mix(in_oklab,var(--surface)_80%,black)] p-5 sm:p-7">
      <figcaption className="label-mono text-[9px] text-primary">REPRESENTATIVE KOTLIN / UI STATE CONTRACT</figcaption>
      <pre className="mt-5 overflow-x-auto font-mono text-xs leading-7 text-muted-foreground"><code>{`data class SituationUiState(\n    val zones: List<Zone>,\n    val selectedZoneId: String?,\n    val isLoading: Boolean,\n)\n\n// UI renders from one state source; events flow back as intents.\nfun onZoneSelected(id: String) {\n    viewModel.selectZone(id)\n}`}</code></pre>
      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">Illustrative snippet based on the documented unidirectional state approach; it is not copied from the private team codebase.</p>
    </figure>
  );
}
