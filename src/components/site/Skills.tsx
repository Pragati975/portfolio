import { motion } from "framer-motion";
import { useState } from "react";
import { SectionLabel, Reveal } from "./primitives";
import { SKILLS } from "@/lib/portfolio-data";

export function Skills() {
  const [active, setActive] = useState<{ name: string; used: string[] } | null>(null);

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8">
      <SectionLabel>TECHNICAL ECOSYSTEM</SectionLabel>
      <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
        <div>
          {SKILLS.map((group, gi) => (
            <Reveal key={group.group} delay={gi * 0.05}>
              <div className="grid grid-cols-1 gap-4 border-b border-border py-7 sm:grid-cols-[160px_1fr]">
                <div className="label-mono text-muted-foreground">{group.group}</div>
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                  {group.items.map((item) => (
                    <button
                      key={group.group + item.name}
                      onMouseEnter={() => setActive(item)}
                      onFocus={() => setActive(item)}
                      onMouseLeave={() => setActive(null)}
                      onBlur={() => setActive(null)}
                      className={`display text-2xl transition-colors sm:text-3xl ${
                        active?.name === item.name ? "text-primary" : "text-foreground/75 hover:text-foreground"
                      }`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="glass-panel min-h-[220px] rounded-sm p-6">
            <div className="label-mono text-[10px] text-muted-foreground">USED IN</div>
            <motion.div key={active?.name ?? "idle"} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <div className="display mt-4 text-3xl text-primary">{active?.name ?? "HOVER A SKILL"}</div>
              <ul className="mt-5 space-y-2">
                {(active?.used ?? ["Pick any technology to see where it was actually used."]).map((u) => (
                  <li key={u} className="flex gap-2 text-sm text-muted-foreground">
                    <span className="text-primary">→</span>
                    {u}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
