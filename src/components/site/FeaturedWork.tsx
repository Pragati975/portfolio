import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDownAZ, ArrowUpRight, Radar, Repeat2, Bell, Search, Layers, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Reveal, SectionLabel } from "./primitives";
import { useServerFn } from "@tanstack/react-start";
import { findRelevantProjects } from "@/lib/project-matcher.functions";
import { EVENTVERSE } from "@/lib/portfolio-data";
import { Button } from "@/components/ui/button";

/* -------------------- RAKSHAK tactical visual -------------------- */
function TacticalMap() {
  return (
    <div className="relative h-full min-h-[300px] w-full overflow-hidden rounded-sm border border-primary/20 bg-[color-mix(in_oklab,var(--surface)_80%,black)]">
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      />
      <svg viewBox="0 0 300 260" className="absolute inset-0 h-full w-full">
        <motion.path
          d="M96 24 L150 18 L190 40 L206 84 L246 112 L232 158 L188 176 L170 226 L136 236 L112 196 L74 176 L58 130 L72 84 Z"
          fill="color-mix(in oklab, var(--primary) 6%, transparent)"
          stroke="var(--primary)"
          strokeWidth="1.1"
          strokeOpacity="0.8"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        <motion.path
          d="M96 24 L150 18 L190 40 L206 84"
          fill="none"
          stroke="var(--destructive)"
          strokeWidth="2"
          strokeDasharray="6 6"
          strokeOpacity="0.8"
          style={{ animation: "dash-flow 6s linear infinite" }}
        />
        <motion.path
          d="M120 200 C 150 150, 170 120, 210 96"
          fill="none"
          stroke="var(--cyan)"
          strokeWidth="1.2"
          strokeDasharray="4 5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: 0.6 }}
        />
        {[
          [150, 60],
          [200, 120],
          [110, 150],
          [175, 190],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="3" fill="var(--primary)" />
            <motion.circle
              cx={cx}
              cy={cy}
              r="3"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="1"
              animate={{ r: [3, 20], opacity: [0.8, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.7 }}
            />
          </g>
        ))}
      </svg>

      <div className="absolute right-3 top-3 h-20 w-20 rounded-full border border-primary/40">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "conic-gradient(from 0deg, color-mix(in oklab, var(--primary) 45%, transparent), transparent 45%)",
            animation: "radar-sweep 3.6s linear infinite",
          }}
        />
      </div>

      <div className="absolute bottom-3 left-3 flex flex-col gap-1.5">
        {[
          { k: "AGENT / SENSOR", v: "ONLINE" },
          { k: "THREAT ZONES", v: "MONITORED" },
          { k: "ROUTE PLANNER", v: "ACTIVE" },
        ].map((r) => (
          <div
            key={r.k}
            className="flex items-center gap-2 label-mono text-[9px] text-muted-foreground"
          >
            <span className="h-1 w-1 rounded-full bg-primary" />
            {r.k}
            <span className="text-primary">{r.v}</span>
          </div>
        ))}
      </div>
      <div className="absolute left-3 top-3 label-mono text-[9px] text-primary">
        SIH25135 // RAKSHAK
      </div>
    </div>
  );
}

/* -------------------- TaskFlow phone -------------------- */
function PhoneMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 120, damping: 14 });
  const ry = useSpring(useMotionValue(0), { stiffness: 120, damping: 14 });
  const rotateX = useTransform(rx, (v) => v);
  const rotateY = useTransform(ry, (v) => v);

  return (
    <div
      ref={ref}
      className="flex h-full items-center justify-center py-6"
      style={{ perspective: 1200 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        ry.set(((e.clientX - (r.left + r.width / 2)) / r.width) * 22);
        rx.set(-((e.clientY - (r.top + r.height / 2)) / r.height) * 22);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-[420px] w-[210px] rounded-[2rem] border border-border bg-[color-mix(in_oklab,var(--surface-2)_90%,black)] p-3 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)]"
      >
        <div className="absolute left-1/2 top-3 h-1.5 w-16 -translate-x-1/2 rounded-full bg-background/80" />
        <div className="mt-6 h-full overflow-hidden rounded-[1.4rem] bg-background p-4">
          <div className="label-mono text-[9px] text-muted-foreground">TODAY</div>
          <div className="display mt-1 text-2xl">TASKFLOW</div>
          <div className="mt-4 space-y-2">
            {[
              "Ship Compose UI",
              "Fix Room migration",
              "Reminder engine",
              "Repeat rules",
              "Theme switcher",
            ].map((t, i) => (
              <motion.div
                key={t}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.09 }}
                className="flex items-center gap-2 rounded-md border border-border/70 bg-surface px-2.5 py-2"
              >
                <span
                  className={`h-3 w-3 rounded-[3px] border ${i < 2 ? "border-primary bg-primary" : "border-muted-foreground"}`}
                />
                <span className="text-[11px] text-muted-foreground">{t}</span>
              </motion.div>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-4 gap-2 border-t border-border pt-3 text-muted-foreground">
            {[Layers, Bell, Repeat2, Search].map((Icon, i) => (
              <Icon key={i} className={`h-4 w-4 ${i === 0 ? "text-primary" : ""}`} />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* -------------------- EventVerse app preview -------------------- */
const ROLES = [
  { name: "Student", items: ["Tech Fest 2025", "Hackathon Kickoff", "Cultural Night"], action: "REGISTER" },
  { name: "Organizer", items: ["Create event", "Scan QR check-in", "Attendee list"], action: "MANAGE" },
  { name: "Admin", items: ["Approve organizers", "Review events", "Campus analytics"], action: "APPROVE" },
];

function EventDash() {
  const [role, setRole] = useState(0);
  const r = ROLES[role]!;

  return (
    <div className="grid h-full grid-cols-1 gap-5 rounded-sm border border-border bg-surface p-5 sm:grid-cols-2">
      <div>
        <div className="label-mono text-[10px] text-muted-foreground">SIGNED IN AS</div>
        <div className="mt-2 flex gap-2" role="tablist" aria-label="EventVerse roles">
          {ROLES.map((x, i) => (
            <button
              key={x.name}
              role="tab"
              aria-selected={role === i}
              onClick={() => setRole(i)}
              className={`rounded-full border px-3 py-1 label-mono text-[9px] transition-colors ${
                role === i
                  ? "border-primary/60 bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {x.name.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-2">
          {r.items.map((t, i) => (
            <motion.div
              key={`${role}-${t}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center justify-between border-b border-border/60 pb-2 text-xs text-muted-foreground"
            >
              <span>{t}</span>
              <span className="font-mono text-[10px] text-primary">{r.action}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center justify-center">
        <div className="grid h-32 w-32 grid-cols-7 gap-[3px] rounded-sm border border-primary/30 p-2" aria-hidden>
          {Array.from({ length: 49 }).map((_, i) => {
            const corner = [0, 1, 7, 8, 5, 6, 12, 13, 35, 36, 42, 43].includes(i);
            const on = corner || (i * 7 + role * 3) % 5 < 2;
            return <span key={i} className={on ? "bg-primary" : "bg-border/40"} />;
          })}
        </div>
        <div className="mt-3 label-mono text-[10px] text-primary">QR CHECK-IN · ZXING</div>
        <div className="mt-2 label-mono text-[9px] text-muted-foreground">
          FIREBASE · CLOUDINARY · GEMINI
        </div>
      </div>
    </div>
  );
}

/* Real screenshots when provided, otherwise the illustrative preview */
function EventShowcase() {
  if (EVENTVERSE.screenshots.length === 0) return <EventDash />;
  return (
    <div className="hide-scrollbar flex gap-4 overflow-x-auto rounded-sm border border-border bg-surface p-5">
      {EVENTVERSE.screenshots.map((shot) => (
        <img
          key={shot.src}
          src={shot.src}
          alt={shot.alt}
          loading="lazy"
          className="h-[420px] w-auto shrink-0 rounded-2xl border border-border object-cover"
        />
      ))}
    </div>
  );
}

/* -------------------- Panel shell -------------------- */
function Panel({
  index,
  id,
  title,
  subtitle,
  badge,
  tech,
  children,
  bullets,
  cta,
  reverse,
}: {
  index: string;
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  tech: string[];
  children: React.ReactNode;
  bullets: string[];
  cta?: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <Reveal>
      <article
        id={id}
        data-cursor="view"
        className="group grid grid-cols-1 items-center gap-8 border-t border-border py-16 lg:grid-cols-2 lg:gap-16 lg:py-24"
      >
        <div className={reverse ? "lg:order-2" : ""}>
          <div className="flex items-center gap-4">
            <span className="label-mono text-muted-foreground">{index}</span>
            {badge && (
              <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 label-mono text-[9px] text-primary">
                {badge}
              </span>
            )}
          </div>
          <h3 className="display mt-5 text-[clamp(2.6rem,7vw,5.5rem)] transition-transform duration-500 group-hover:translate-x-2">
            {title}
          </h3>
          <p className="mt-3 text-lg text-muted-foreground">{subtitle}</p>
          <ul className="mt-6 space-y-2">
            {bullets.map((b) => (
              <li key={b} className="flex gap-3 text-sm text-muted-foreground">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2 opacity-70 transition-opacity duration-500 group-hover:opacity-100">
            {tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border px-3 py-1 label-mono text-[9px] text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>
          {cta && <div className="mt-8">{cta}</div>}
        </div>
        <motion.div
          className={reverse ? "lg:order-1" : ""}
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </article>
    </Reveal>
  );
}

export function FeaturedWork() {
  const [filter, setFilter] = useState<"ALL" | ProjectKey>("ALL");
  const [sort, setSort] = useState<"featured" | "alphabetical" | "newest">("featured");
  const [roleDescription, setRoleDescription] = useState("");
  const [roleTouched, setRoleTouched] = useState(false);
  const [matchState, setMatchState] = useState<
    | { status: "idle" }
    | { status: "loading" }
    | { status: "success"; recommendations: { projectId: string; title: string; href: string; evidence: string[] }[] }
    | { status: "error"; message: string }
  >({ status: "idle" });
  const findProjects = useServerFn(findRelevantProjects);

  const visibleProjects = [...PROJECTS]
    .filter((project) => filter === "ALL" || project.key === filter)
    .sort((a, b) => {
      if (sort === "alphabetical") return a.title.localeCompare(b.title);
      if (sort === "newest") return Number(b.year) - Number(a.year) || a.order - b.order;
      return a.order - b.order;
    });

  return (
    <section id="work" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8">
      <SectionLabel>SELECTED WORK</SectionLabel>
      <h2 className="display mt-6 text-[clamp(2.6rem,9vw,7.5rem)]">SELECTED WORK</h2>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Things I've built while learning how to build better things.
      </p>

      <form
        className="mt-10 grid gap-5 border-y border-border py-6 lg:grid-cols-[1fr_auto] lg:items-end"
        aria-label="Find projects relevant to a role or challenge"
        onSubmit={async (event) => {
          event.preventDefault();
          const description = roleDescription.trim();
          if (description.length < 8) {
            setMatchState({ status: "error", message: "Please add a little more detail (at least 8 characters)." });
            return;
          }
          setMatchState({ status: "loading" });
          try {
            const result = await findProjects({ data: { roleDescription: description } });
            if (!result.ok) {
              setMatchState({ status: "error", message: result.error });
              return;
            }
            setMatchState({ status: "success", recommendations: result.recommendations });
          } catch (error) {
            setMatchState({ status: "error", message: "The recommendations could not be loaded. Please try again." });
          }
        }}
      >
        <label className="block">
          <span className="label-mono text-[10px] text-muted-foreground">PROJECT MATCHER / AI</span>
          <span className="mt-2 block text-sm text-muted-foreground">Describe a role or technical challenge to find the most relevant published projects.</span>
          <textarea
            aria-label="Role or technical challenge"
            value={roleDescription}
            onChange={(event) => setRoleDescription(event.currentTarget.value)}
            onBlur={() => setRoleTouched(true)}
            maxLength={800}
            minLength={8}
            required
            aria-invalid={roleTouched && roleDescription.trim().length < 8}
            aria-describedby={roleTouched && roleDescription.trim().length < 8 ? "project-matcher-input-error" : "project-matcher-count"}
            rows={3}
            placeholder="e.g. Android engineer building offline-first task tools"
            className="mt-4 w-full resize-y border-b border-border bg-transparent py-3 text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-primary"
          />
          {roleTouched && roleDescription.trim().length < 8 && <span id="project-matcher-input-error" role="alert" className="mt-2 block text-sm text-destructive">Please add at least 8 characters.</span>}
          <span id="project-matcher-count" className="mt-2 block text-right label-mono text-[9px] text-muted-foreground">{roleDescription.length}/800</span>
        </label>
        <Button type="submit" disabled={matchState.status === "loading"} className="min-h-11 rounded-full px-6 label-mono">
          <Sparkles aria-hidden="true" className="h-4 w-4" />
          {matchState.status === "loading" ? "FINDING MATCHES…" : "FIND PROJECTS"}
        </Button>
        <div className="lg:col-span-2" aria-live="polite" aria-atomic="true">
          {matchState.status === "loading" && <p role="status" className="label-mono text-[10px] text-primary">COMPARING YOUR DESCRIPTION WITH PUBLISHED PROJECT DETAILS…</p>}
          {matchState.status === "error" && <p role="alert" className="text-sm text-destructive">{matchState.message}</p>}
          {matchState.status === "success" && matchState.recommendations.length === 0 && <p role="status" className="text-sm text-muted-foreground">No strong project match found in the published work.</p>}
          {matchState.status === "success" && matchState.recommendations.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {matchState.recommendations.map((project) => (
                <article key={project.projectId} className="border-l border-primary pl-4">
                  <a href={project.href} className="display text-2xl text-foreground hover:text-primary">{project.title} <ArrowUpRight aria-hidden="true" className="inline h-4 w-4" /></a>
                  <ul className="mt-3 space-y-2">
                    {project.evidence.map((fact) => <li key={fact} className="text-sm leading-relaxed text-muted-foreground">{fact}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          )}
        </div>
      </form>

      <div className="mt-10 flex flex-col gap-4 border-y border-border py-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="hide-scrollbar flex max-w-full gap-2 overflow-x-auto"
          role="tablist"
          aria-label="Selected work filters"
        >
          {(["ALL", ...PROJECT_KEYS] as const).map((key) => (
            <button
              key={key}
              role="tab"
              aria-selected={filter === key}
              onClick={() => setFilter(key)}
              className={`shrink-0 rounded-full border px-4 py-2 label-mono transition-colors ${
                filter === key
                  ? "border-primary/60 bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
            >
              {key}
            </button>
          ))}
        </div>
        <label className="flex shrink-0 items-center gap-2 label-mono text-[10px] text-muted-foreground">
          <ArrowDownAZ className="h-3.5 w-3.5 text-primary" />
          <span className="sr-only">Sort selected work</span>
          <select
            aria-label="Sort selected work"
            value={sort}
            onChange={(event) => setSort(event.target.value as typeof sort)}
            className="cursor-pointer bg-transparent py-2 text-foreground outline-none"
          >
            <option value="featured" className="bg-background">
              FEATURED ORDER
            </option>
            <option value="newest" className="bg-background">
              NEWEST FIRST
            </option>
            <option value="alphabetical" className="bg-background">
              A — Z
            </option>
          </select>
        </label>
      </div>

      <div aria-live="polite">{visibleProjects.map((project) => renderProject(project.key))}</div>

      <div className="flex items-center gap-2 border-t border-border pt-6 label-mono text-[10px] text-muted-foreground">
        <Radar className="h-3 w-3 text-primary" /> Previews are illustrative interface
        reconstructions, not screenshots.
      </div>
      <Link
        to="/blog"
        className="mt-5 inline-flex items-center gap-2 label-mono text-[10px] text-primary hover:text-foreground"
      >
        READ THE ANDROID BUILD NOTES <ArrowUpRight className="h-3.5 w-3.5" />
      </Link>
    </section>
  );
}

type ProjectKey = "RAKSHAK" | "TASKFLOW" | "EVENTVERSE";

const PROJECT_KEYS: ProjectKey[] = ["RAKSHAK", "TASKFLOW", "EVENTVERSE"];
const PROJECTS: { key: ProjectKey; title: string; year: string; order: number }[] = [
  { key: "RAKSHAK", title: "RAKSHAK", year: "2025", order: 1 },
  { key: "EVENTVERSE", title: "EVENTVERSE", year: "2026", order: 2 },
  { key: "TASKFLOW", title: "TASKFLOW", year: "2025", order: 3 },
  ];

function renderProject(key: ProjectKey) {
  if (key === "RAKSHAK") {
    return (
      <Panel
        key={key}
        id="rakshak"
        index="01"
        badge="SMART INDIA HACKATHON 2025"
        title="RAKSHAK"
        subtitle="AI-powered situational awareness system"
        bullets={[
          "Problem statement SIH25135 — reached the SIH 2025 Grand Finale.",
          "3rd Place — Internal SIH Hackathon.",
          "Team project: my contribution focused on the Android client and UI/data flow.",
        ]}
        tech={["Android", "Kotlin", "AI/ML", "Maps", "Firebase"]}
        cta={
          <div className="flex flex-wrap gap-3">
            <Link
              to="/work/rakshak"
              className="group/cta inline-flex items-center gap-2 rounded-full border border-primary/50 px-6 py-3 label-mono text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              EXPLORE CASE STUDY
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href="https://github.com/Pragati975/sih_dashboard.git"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 label-mono text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
            >
              VIEW REPOSITORY <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        }
      >
        <TacticalMap />
      </Panel>
    );
  }

  if (key === "TASKFLOW") {
    return (
      <Panel
        key={key}
        id="taskflow"
        index="03"
        title="TASKFLOW"
        subtitle="Modern Android productivity application"
        bullets={[
          "Task groups, subtasks, reminders and repeat options.",
          "Search, themes and responsive layouts across screen sizes.",
          "MVI architecture with Hilt, Room, DataStore, Coroutines and Flow.",
        ]}
        tech={[
          "Kotlin",
          "Jetpack Compose",
          "MVI",
          "Hilt",
          "Room",
          "DataStore",
          "Firebase",
          "Coroutines",
          "Flow",
        ]}
        cta={
          <a
            href="https://github.com/Pragati975/TaskFlow2.git"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-primary/50 px-6 py-3 label-mono text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            VIEW REPOSITORY <ArrowUpRight className="h-4 w-4" />
          </a>
        }
      >
        <PhoneMockup />
      </Panel>
    );
  }

  const linkCls =
    "inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 label-mono text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary";
  return (
    <Panel
      key={key}
      id="eventverse"
      index="02"
      badge="PLAY STORE ROLLOUT IN PROGRESS"
      title="PMEC EVENTVERSE"
      subtitle="Role-based campus event management app"
      reverse
      bullets={[
        "Student, Organizer and Admin roles with Firebase Auth and Firestore.",
        "QR-code event check-in with ZXing; image uploads via Cloudinary.",
        "Gemini assistance over REST; core features complete, push notifications and Play Store release in progress.",
        ...(EVENTVERSE.impact ? [EVENTVERSE.impact] : []),
      ]}
      tech={["Kotlin", "Jetpack Compose", "Firebase", "Firestore", "Cloudinary", "ZXing", "Gemini API"]}
      cta={
        <div className="flex flex-wrap gap-3">
          <Link
            to="/work/eventverse"
            className="inline-flex items-center gap-2 rounded-full border border-primary/50 px-6 py-3 label-mono text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            EXPLORE CASE STUDY <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a href={EVENTVERSE.repo} target="_blank" rel="noreferrer" className={linkCls}>
            VIEW REPOSITORY <ArrowUpRight className="h-4 w-4" />
          </a>
          {EVENTVERSE.liveSite && (
            <a href={EVENTVERSE.liveSite} target="_blank" rel="noreferrer" className={linkCls}>
              LIVE WEB VERSION <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {EVENTVERSE.apk && (
            <a href={EVENTVERSE.apk} target="_blank" rel="noreferrer" className={linkCls}>
              GET THE APP <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {EVENTVERSE.demoVideo && (
            <a href={EVENTVERSE.demoVideo} target="_blank" rel="noreferrer" className={linkCls}>
              WATCH DEMO <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      }
    >
      <EventShowcase />
    </Panel>
  );
}
