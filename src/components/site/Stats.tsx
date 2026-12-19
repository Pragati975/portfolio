import { Counter, Reveal } from "./primitives";

export function Stats() {
  return (
    <section className="border-y border-border/70">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-px bg-border/50 sm:grid-cols-4">
        {[
          { top: "2024—2028", bottom: "B.Tech CSE" },
          { top: "SIH 2025", bottom: "Grand Finale" },
          { top: "3rd", bottom: "Internal Hackathon" },
          { top: null, bottom: "LeetCode Problems" },
        ].map((s, i) => (
          <Reveal key={s.bottom} delay={i * 0.08} className="bg-background">
            <div className="px-5 py-10 sm:px-8 sm:py-14">
              <div className="display text-[clamp(1.6rem,3.4vw,2.9rem)] text-foreground">
                {s.top ?? <Counter to={40} suffix="+" />}
              </div>
              <div className="mt-3 label-mono text-muted-foreground">{s.bottom}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
