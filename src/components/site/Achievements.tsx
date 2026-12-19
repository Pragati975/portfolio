import { motion } from "framer-motion";
import { Award, GraduationCap, Trophy } from "lucide-react";
import { SectionLabel } from "./primitives";

const ITEMS = [
  { icon: Trophy, title: "SMART INDIA HACKATHON 2025", sub: "Grand Finale", meta: "SIH25135 — RAKSHAK" },
  { icon: Award, title: "SIH INTERNAL HACKATHON", sub: "3rd Place", meta: "Institute level" },
  { icon: GraduationCap, title: "B.TECH CSE", sub: "2024—2028", meta: "In progress" },
];

export function Achievements() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8">
      <SectionLabel>ACHIEVEMENTS</SectionLabel>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {ITEMS.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-sm border border-border bg-surface p-8 transition-colors hover:border-primary/50"
          >
            <div
              aria-hidden
              className="absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--primary) 22%, transparent), transparent 70%)" }}
            />
            <it.icon className="h-6 w-6 text-primary" />
            <div className="display mt-8 text-2xl leading-tight">{it.title}</div>
            <div className="mt-3 label-mono text-primary">{it.sub}</div>
            <div className="mt-2 label-mono text-[9px] text-muted-foreground">{it.meta}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
