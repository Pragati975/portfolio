import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { DisplayLines, Magnetic } from "./primitives";
import { LINKS } from "@/lib/portfolio-data";

const NODES = [
  { label: "KOTLIN", x: 18, y: 20, d: 0.9 },
  { label: "ANDROID", x: 62, y: 12, d: 0.5 },
  { label: "JAVA", x: 78, y: 40, d: 1.1 },
  { label: "AI", x: 30, y: 55, d: 0.7 },
  { label: "GIT", x: 8, y: 74, d: 1.3 },
  { label: "FIREBASE", x: 55, y: 78, d: 0.6 },
  { label: "NEXT.JS", x: 84, y: 66, d: 1 },
];

const EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [0, 3],
  [3, 5],
  [2, 6],
  [3, 4],
  [5, 6],
];

function TechField() {
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });
  const reduce = useReducedMotion();
  const [mobile, setMobile] = useState(true);

  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    const move = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 40);
      my.set((e.clientY / window.innerHeight - 0.5) * 40);
    };
    if (!reduce) window.addEventListener("mousemove", move);
    return () => {
      window.removeEventListener("resize", check);
      window.removeEventListener("mousemove", move);
    };
  }, [mx, my, reduce]);

  const tx = useTransform(mx, (v) => v);
  const ty = useTransform(my, (v) => v);

  return (
    <motion.div
      aria-hidden
      style={{ x: tx, y: ty }}
      className="absolute inset-0 opacity-70 md:opacity-100"
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {EDGES.map(([a, b], i) => (
          <motion.line
            key={i}
            x1={NODES[a]!.x}
            y1={NODES[a]!.y}
            x2={NODES[b]!.x}
            y2={NODES[b]!.y}
            stroke="var(--primary)"
            strokeWidth={0.12}
            strokeOpacity={0.35}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, delay: 0.8 + i * 0.1 }}
          />
        ))}
      </svg>

      {NODES.map((n, i) => (
        <motion.div
          key={n.label}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 + i * 0.08, duration: 0.7 }}
        >
          <motion.div
            animate={reduce ? { y: 0 } : { y: [0, -10, 0] }}
            transition={{ duration: 5 + n.d * 2, repeat: Infinity, ease: "easeInOut" }}
            className="glass-panel rounded-full px-3 py-1.5 label-mono text-[10px] text-muted-foreground"
          >
            <span className="mr-1.5 inline-block h-1 w-1 rounded-full bg-primary align-middle" />
            {n.label}
          </motion.div>
        </motion.div>
      ))}

      {!mobile &&
        Array.from({ length: 26 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-[2px] w-[2px] rounded-full bg-primary/50"
            style={{ left: `${(i * 37) % 100}%`, top: `${(i * 61) % 100}%` }}
            animate={reduce ? { opacity: 0.4 } : { opacity: [0.1, 0.7, 0.1], y: [0, -18, 0] }}
            transition={{ duration: 6 + (i % 5), repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
    </motion.div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative grain flex min-h-[100svh] items-center overflow-hidden pt-28"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(80% 60% at 75% 25%, color-mix(in oklab, var(--primary) 12%, transparent), transparent 70%), radial-gradient(60% 50% at 10% 90%, color-mix(in oklab, var(--cyan) 8%, transparent), transparent 70%)",
        }}
      />
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="mb-8 flex items-center gap-3 label-mono text-muted-foreground"
          >
            <span className="h-px w-10 bg-primary/60" />
            PRAGATI RANI GOUDA — PORTFOLIO 2026
          </motion.div>

          <h1 className="sr-only">
            Pragati Rani Gouda — Computer Science Engineer and Android Developer
          </h1>
          <div aria-hidden>
            <DisplayLines
              lines={["I BUILD", "DIGITAL", "THINGS."]}
              delay={0.25}
              className="text-[clamp(3.4rem,13vw,11rem)]"
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-8 label-mono text-primary"
          >
            Computer Science Engineer • Android Developer • Builder
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.92 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Computer Science undergraduate building Android applications, AI-powered tools, and
            real-world software while learning by shipping.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="#work"
                className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 label-mono text-primary-foreground transition-shadow hover:glow-primary"
              >
                EXPLORE MY WORK
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-full border border-border px-7 py-4 label-mono text-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                GITHUB
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <div className="relative h-[320px] w-full sm:h-[420px] lg:h-[560px]">
          <TechField />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 label-mono text-[10px] text-muted-foreground"
      >
        SCROLL
      </motion.div>
    </section>
  );
}
