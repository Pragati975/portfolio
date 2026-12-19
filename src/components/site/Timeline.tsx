import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { SectionLabel } from "./primitives";
import { TIMELINE } from "@/lib/portfolio-data";

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.8"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const opacity = useTransform(scrollYProgress, [0, 0.05], [0, 1]);

  return (
    <section id="experience" className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8">
      <SectionLabel>EXPERIENCE / JOURNEY</SectionLabel>
      <h2 className="display mt-6 text-[clamp(2.4rem,8vw,6rem)]">THE JOURNEY</h2>

      <div ref={ref} className="relative mt-16 pl-8 sm:pl-16">
        <div className="absolute left-1 top-0 h-full w-px bg-border sm:left-3" />
        <motion.div
          style={{ scaleY, opacity, transformOrigin: "top" }}
          className="absolute left-1 top-0 h-full w-px bg-primary sm:left-3"
        />

        {TIMELINE.map((t, i) => (
          <motion.div
            key={t.year + t.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="relative pb-16 last:pb-0"
          >
            <span className="absolute -left-[27px] top-2 h-2 w-2 rounded-full bg-primary sm:-left-[51px]" />
            <div className="label-mono text-primary">{t.year}</div>
            <h3 className="display mt-3 text-[clamp(1.6rem,4vw,3rem)]">{t.title}</h3>
            {t.note && <p className="mt-2 text-muted-foreground">{t.note}</p>}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
