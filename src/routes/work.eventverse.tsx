import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Contact";
import { CustomCursor } from "@/components/site/CustomCursor";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { DisplayLines, Reveal, SectionLabel } from "@/components/site/primitives";
import { EVENTVERSE } from "@/lib/portfolio-data";

const TITLE = "PMEC EventVerse Case Study — Pragati Rani Gouda";
const DESC =
  "Case study of PMEC EventVerse, a role-based Android campus event management app built with Kotlin, Jetpack Compose, Firebase, ZXing and Cloudinary.";

export const Route = createFileRoute("/work/eventverse")({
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
  component: EventVerseCaseStudy,
});

const SECTIONS = [
  {
    n: "01",
    t: "PROBLEM",
    body: [
      "Campus events run on scattered tools: posters, forms, chat groups and paper lists. Students struggle to discover what is on, organizers struggle to track registrations, and nobody has one place to approve events or verify attendance.",
    ],
  },
  {
    n: "02",
    t: "SOLUTION",
    body: [
      "EventVerse is a single Android app with three roles. Students browse and register for events, organizers create events and check attendees in, and admins approve organizers and events before they go public.",
      "QR codes are generated and scanned in the app for event check-in.",
    ],
  },
  {
    n: "03",
    t: "ARCHITECTURE",
    body: [
      "A Kotlin and Jetpack Compose client talks to Firebase Authentication and Cloud Firestore (asia-south2, Delhi) for identity, roles and event data. Images go to Cloudinary using an unsigned upload preset, and QR codes are generated and scanned on-device with ZXing. The Gemini API is called over HTTP REST.",
    ],
    diagram: true,
  },
  {
    n: "04",
    t: "ENGINEERING DECISIONS",
    body: [
      "Gemini over REST, not the SDK: the key format caused SDK issues, so requests are plain HTTP calls with a thin wrapper. It is easy to swap or mock.",
      "Secrets out of source: after GitHub push protection flagged keys in a commit, they moved to local.properties and BuildConfig.",
    ],
    code: true,
  },
  {
    n: "05",
    t: "CHALLENGES",
    body: [
      "A Firestore boolean kept reading as false. Kotlin's property naming turned isApproved into a field called approved, so documents and data class disagreed. Renaming the property to approved fixed the mapping.",
      "The first prototype was built in Flutter/FlutterFlow and later rebuilt natively. Along the way I debugged expired Firestore security rules, a stuck emulator and unresponsive navigation buttons.",
    ],
  },
  {
    n: "06",
    t: "STATUS & NEXT",
    body: [
      "Core features are complete. Still in progress: working push notifications and a Play Store release.",
      "Known limit: keys in BuildConfig still ship inside the APK. The next step is routing Gemini calls through a small backend or Cloud Function, and enabling Firebase App Check.",
    ],
  },
  {
    n: "07",
    t: "LEARNINGS",
    body: [
      "Role-based access needs to be designed in the data model and security rules first, not bolted on to the UI.",
      "Keeping secrets out of the repo from day one is far cheaper than cleaning history later.",
    ],
  },
];

function EventVerseCaseStudy() {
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
          {["ANDROID APP", "FIREBASE", "PLAY STORE ROLLOUT IN PROGRESS"].map((b, i) => (
            <span
              key={b}
              className={`rounded-full border px-3 py-1 label-mono text-[9px] ${
                i === 0
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-border text-muted-foreground"
              }`}
            >
              {b}
            </span>
          ))}
        </div>

        <div className="mt-8">
          <h1 className="sr-only">PMEC EventVerse — campus event management app case study</h1>
          <div aria-hidden>
            <DisplayLines lines={["EVENTVERSE"]} className="text-[clamp(3rem,12vw,9rem)]" />
          </div>
        </div>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          A role-based Android app for discovering, running and checking in to campus events.
        </p>

        <div className="no-print mt-8 flex flex-wrap gap-3">
          <a
            href={EVENTVERSE.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 label-mono text-primary-foreground hover:glow-primary"
          >
            SOURCE REPOSITORY <ExternalLink className="h-4 w-4" />
          </a>
          {EVENTVERSE.liveSite && (
            <a
              href={EVENTVERSE.liveSite}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 label-mono text-muted-foreground hover:border-primary/60 hover:text-primary"
            >
              LIVE WEB VERSION <ExternalLink className="h-4 w-4" />
            </a>
          )}
          {EVENTVERSE.demoVideo && (
            <a
              href={EVENTVERSE.demoVideo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 label-mono text-muted-foreground hover:border-primary/60 hover:text-primary"
            >
              WATCH DEMO <ExternalLink className="h-4 w-4" />
            </a>
          )}
          <Link
            to="/blog/$slug"
            params={{ slug: "eventverse-learning-real-time-android" }}
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 label-mono text-muted-foreground hover:border-primary/60 hover:text-primary"
          >
            READ THE BUILD NOTES
          </Link>
        </div>

        {EVENTVERSE.screenshots.length > 0 && (
          <div className="hide-scrollbar mt-12 flex gap-4 overflow-x-auto">
            {EVENTVERSE.screenshots.map((shot) => (
              <img
                key={shot.src}
                src={shot.src}
                alt={shot.alt}
                loading="lazy"
                className="h-[460px] w-auto shrink-0 rounded-2xl border border-border"
              />
            ))}
          </div>
        )}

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
                  {s.diagram && <ArchitectureDiagram />}
                  {s.code && <SecretsSnippet />}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-16 border-t border-border pt-6 label-mono text-[10px] text-muted-foreground">
          No users, installs or metrics are claimed beyond what is stated above.
        </p>
      </main>
      <Footer />
    </>
  );
}

function ArchitectureDiagram() {
  const box = "border border-border px-3 py-4 label-mono text-[10px] text-foreground";
  return (
    <figure className="mt-8 border border-border bg-surface p-5 sm:p-7">
      <figcaption className="label-mono text-[9px] text-primary">HIGH-LEVEL ARCHITECTURE</figcaption>
      <div className="mt-6 grid items-center gap-3 text-center sm:grid-cols-[1fr_auto_1fr]">
        <div className="border border-primary/40 px-3 py-6 label-mono text-[10px] text-foreground">
          ANDROID CLIENT
          <div className="mt-2 text-[9px] text-muted-foreground">KOTLIN · COMPOSE · ZXING</div>
        </div>
        <span className="label-mono text-primary">⇄</span>
        <div className="grid gap-3">
          <div className={box}>FIREBASE AUTH + FIRESTORE</div>
          <div className={box}>CLOUDINARY (IMAGES)</div>
          <div className={box}>GEMINI API (REST)</div>
        </div>
      </div>
      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
        Simplified from the project structure; not an exported system diagram.
      </p>
    </figure>
  );
}

function SecretsSnippet() {
  return (
    <figure className="mt-8 border border-border bg-[color-mix(in_oklab,var(--surface)_80%,black)] p-5 sm:p-7">
      <figcaption className="label-mono text-[9px] text-primary">ILLUSTRATIVE KOTLIN / GRADLE</figcaption>
      <pre className="mt-5 overflow-x-auto font-mono text-xs leading-7 text-muted-foreground">
        <code>{`// local.properties (git-ignored)
GEMINI_API_KEY=...

// build.gradle.kts
buildConfigField("String", "GEMINI_API_KEY", "\\"\${props["GEMINI_API_KEY"]}\\"")

// Firestore maps this field as "approved"
data class Event(val approved: Boolean = false)`}</code>
      </pre>
    </figure>
  );
}
