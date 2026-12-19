import { useEffect, useRef, useState } from "react";

type Mode = "default" | "link" | "view" | "drag";

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("default");
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { ...target };
    let raf = 0;

    const move = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);
      const el = (e.target as HTMLElement)?.closest?.("[data-cursor]") as HTMLElement | null;
      if (el) setMode((el.dataset['cursor'] as Mode) ?? "default");
      else if ((e.target as HTMLElement)?.closest?.("a,button,[role='button'],input,textarea"))
        setMode("link");
      else setMode("default");
    };

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.16;
      pos.y += (target.y - pos.y) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("mousemove", move);
    document.documentElement.style.cursor = "none";
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      document.documentElement.style.cursor = "";
    };
  }, []);

  if (!enabled) return null;

  const size = mode === "view" || mode === "drag" ? 96 : mode === "link" ? 44 : 14;
  const label = mode === "view" ? "VIEW" : mode === "drag" ? "DRAG →" : "";

  return (
    <div
      ref={dot}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[999] hidden md:block"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div
        className="flex items-center justify-center rounded-full border border-primary/70 label-mono text-primary"
        style={{
          width: size,
          height: size,
          marginLeft: -size / 2,
          marginTop: -size / 2,
          background:
            mode === "default"
              ? "var(--primary)"
              : "color-mix(in oklab, var(--primary) 12%, transparent)",
          backdropFilter: mode === "default" ? undefined : "blur(4px)",
          transition: "width .28s cubic-bezier(.22,1,.36,1), height .28s cubic-bezier(.22,1,.36,1), margin .28s cubic-bezier(.22,1,.36,1), background .2s",
        }}
      >
        {label}
      </div>
    </div>
  );
}
