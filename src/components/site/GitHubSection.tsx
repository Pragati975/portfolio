import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { useEffect, useState } from "react";
import { LINKS } from "@/lib/portfolio-data";
import { Magnetic, Reveal, SectionLabel } from "./primitives";

type Repo = { id: number; name: string; description: string | null; language: string | null; html_url: string; updated_at: string };

export function GitHubSection() {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch("https://api.github.com/users/Pragati975/repos?sort=updated&per_page=6")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("gh"))))
      .then((d: Repo[]) => alive && setRepos(Array.isArray(d) ? d : []))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8">
      <SectionLabel>OPEN SOURCE / PROFILES</SectionLabel>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
        <h2 className="display text-[clamp(2.2rem,7vw,5.5rem)]">FROM GITHUB</h2>
        <Magnetic>
          <a
            href={LINKS.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 label-mono transition-colors hover:border-primary/60 hover:text-primary"
          >
            <Github className="h-4 w-4" /> @Pragati975 <ArrowUpRight className="h-4 w-4" />
          </a>
        </Magnetic>
      </div>

      <div className="mt-10 grid gap-px bg-border/60 sm:grid-cols-2 lg:grid-cols-3">
        {repos?.length
          ? repos.map((r, i) => (
              <motion.a
                key={r.id}
                href={r.html_url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group bg-background p-6 transition-colors hover:bg-surface"
              >
                <div className="flex items-center justify-between label-mono text-[10px] text-muted-foreground">
                  <span>{r.language ?? "REPO"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <div className="display mt-5 text-2xl">{r.name}</div>
                <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
                  {r.description ?? "No description provided."}
                </p>
              </motion.a>
            ))
          : (
            <div className="bg-background p-8 sm:col-span-2 lg:col-span-3">
              <p className="text-sm text-muted-foreground">
                {failed
                  ? "Live GitHub data isn't available right now — visit the profile directly for the latest repositories."
                  : "Loading public repositories…"}
              </p>
            </div>
          )}
      </div>

      <Reveal className="mt-16">
        <div className="glass-panel flex flex-wrap items-center justify-between gap-6 rounded-sm p-8">
          <div>
            <div className="label-mono text-muted-foreground">LINKEDIN</div>
            <p className="display mt-3 text-[clamp(1.8rem,4vw,3rem)]">LET'S CONNECT</p>
          </div>
          <Magnetic>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 label-mono text-primary-foreground"
            >
              <Linkedin className="h-4 w-4" /> LET'S CONNECT <ArrowUpRight className="h-4 w-4" />
            </a>
          </Magnetic>
        </div>
      </Reveal>
    </section>
  );
}
