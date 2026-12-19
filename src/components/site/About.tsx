import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { DisplayLines, Reveal, SectionLabel } from "./primitives";

const WORDS = ["BUILD", "BREAK", "DEBUG", "LEARN", "REPEAT"] as const;

function BeyondWord({ word }: { word: (typeof WORDS)[number] }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      className="group relative border-b border-border py-6"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      tabIndex={0}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <motion.span
          className="display text-[clamp(2.6rem,10vw,7rem)]"
          animate={
            hover && word === "BREAK"
              ? { x: [0, -6, 5, -3, 0], skewX: [0, 6, -5, 2, 0], color: ["#fff", "var(--cyan)", "var(--destructive)", "#fff"] }
              : { x: 0, skewX: 0 }
          }
          transition={{ duration: 0.5, repeat: hover && word === "BREAK" ? Infinity : 0 }}
          style={{ color: hover && word !== "BREAK" ? "var(--primary)" : undefined }}
        >
          {word}
        </motion.span>

        <div className="min-w-[220px] text-right">
          {word === "DEBUG" && (
            <code className="font-mono text-xs text-primary">
              {hover ? "> stack trace resolved ✓" : "> waiting..."}
            </code>
          )}
          {word === "BUILD" && (
            <div className="flex justify-end gap-1.5">
              {[0, 1, 2, 3].map((i) => (
                <motion.span
                  key={i}
                  className="h-8 w-8 rounded-sm border border-border bg-surface"
                  animate={hover ? { y: -6 - i * 2, borderColor: "var(--primary)" } : { y: 0 }}
                  transition={{ delay: i * 0.05 }}
                />
              ))}
            </div>
          )}
          {word === "LEARN" && (
            <div className="flex justify-end gap-2">
              {["DSA", "AI", "KMP"].map((n, i) => (
                <motion.span
                  key={n}
                  className="rounded-full border border-border px-2.5 py-1 label-mono text-[9px] text-muted-foreground"
                  animate={hover ? { y: [0, -8, 0], borderColor: "var(--primary)" } : { y: 0 }}
                  transition={{ duration: 1.6, repeat: hover ? Infinity : 0, delay: i * 0.2 }}
                >
                  {n}
                </motion.span>
              ))}
            </div>
          )}
          {word === "REPEAT" && (
            <motion.span
              className="label-mono text-[10px] text-muted-foreground"
              animate={hover ? { opacity: [1, 0.3, 1] } : { opacity: 1 }}
              transition={{ duration: 1.2, repeat: hover ? Infinity : 0 }}
            >
              ↻ AGAIN, BUT BETTER
            </motion.span>
          )}
        </div>
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8">
      <SectionLabel>ABOUT</SectionLabel>
      <div className="mt-8 grid gap-12 lg:grid-cols-2">
        <div>
          <DisplayLines
            lines={["A STUDENT.", "A BUILDER.", "STILL FIGURING", "THINGS OUT."]}
            className="text-[clamp(2rem,5.5vw,4.4rem)]"
          />
        </div>
        <Reveal className="max-w-xl space-y-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
          <div>
            <p>
              I'm a Computer Science Engineering student who enjoys turning ideas into working
              software. My current focus is Android development with Kotlin and Jetpack Compose,
              while strengthening my DSA and software engineering fundamentals and exploring
              AI-powered applications.
            </p>
            <p className="mt-5">
              I learn mostly by building — breaking things, debugging them, rebuilding them, and
              gradually making them better.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 pt-2 label-mono text-[10px]">
            <Link to="/blog" className="inline-flex items-center gap-2 text-primary hover:text-foreground">
              READ THE BUILD NOTES <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary">
              FULL CONTACT PAGE <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>
      </div>

      <div className="mt-28">
        <SectionLabel>BEYOND CODE</SectionLabel>
        <div className="mt-8">
          {WORDS.map((w) => (
            <BeyondWord key={w} word={w} />
          ))}
        </div>
      </div>
    </section>
  );
}
