import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

const TEXT = "I don't just want to learn technology. I want to build with it.";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const color = useTransform(progress, range, [
    "oklch(0.66 0.012 160)",
    "oklch(0.97 0.004 150)",
  ]);
  return (
    <span className="relative mr-[0.28em] inline-block">
      <motion.span style={{ opacity, color }}>{children}</motion.span>
    </span>
  );
}

export function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.2"],
  });
  const words = TEXT.split(" ");

  return (
    <section ref={ref} className="mx-auto max-w-[1200px] px-5 py-32 sm:px-8 sm:py-48">
      <p className="display flex flex-wrap text-[clamp(2rem,6vw,5rem)] leading-[1.05]">
        {words.map((w, i) => {
          const start = i / words.length;
          const end = start + 1 / words.length;
          return (
            <Word key={w + i} progress={scrollYProgress} range={[start, end]}>
              {w}
            </Word>
          );
        })}
      </p>
    </section>
  );
}
