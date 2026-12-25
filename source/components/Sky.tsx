"use client";
import { useEffect, useRef, useState } from "react";
import type { Scene, Swarm } from "./swarm";

declare global { interface Window { __swarm?: Swarm } }

/** Le ciel : un seul canvas pour toute la page. La nuée rejoint le bloc [data-scene] visible. */
export default function Sky({ pause, play }: { pause: string; play: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const running = useRef(true);
  const wake = useRef(() => {});
  const [on, setOn] = useState(true);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = canvas.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const blocks = [...document.querySelectorAll<HTMLElement>("[data-scene]")];
    let swarm: Swarm | undefined, frame = 0, last = 0, y = scrollY, gone = false, blank = true, drawn = "";

    const pick = () => {
      let best: HTMLElement | undefined, score = 0;
      for (const b of blocks) {
        const r = b.getBoundingClientRect();
        const seen = (Math.min(innerHeight, r.bottom) - Math.max(70, r.top)) / r.height;
        if (seen > score + (b.dataset.scene === swarm?.scene ? -0.15 : 0)) { score = seen; best = b; }
      }
      return best;
    };
    const tick = (now: number) => {
      frame = 0;
      const s = swarm, b = pick();
      setShown(!!s && !!b && b.dataset.scene !== "rest");
      if (!s || document.hidden) return;
      if (!b) { if (!blank) { s.follow(s.scene, new DOMRect(-9999, -9999, 1, 1), scrollY - y); s.draw(0); blank = true; } y = scrollY; return; }
      const dt = Math.min(0.033, (now - last) / 1000 || 0.016);
      s.follow(b.dataset.scene as Scene, b.getBoundingClientRect(), scrollY - y);
      y = scrollY; last = now; blank = false;
      if (still || !running.current) {
        const key = `${s.scene}${s.linked}`;
        if (still || drawn !== key) s.settle();
        drawn = key;
        s.draw(3, still ? 0.3 : 1);
      } else { drawn = `${s.scene}${s.linked}`; s.step(dt); s.draw(now / 1000); frame = requestAnimationFrame(tick); }
    };
    const start = () => { if (!frame && swarm) { last = performance.now(); frame = requestAnimationFrame(tick); } };
    const size = () => { swarm?.resize(); start(); };
    const move = (e: PointerEvent) => { if (swarm) swarm.pointer = { x: e.clientX, y: e.clientY - swarm.top }; };
    const leave = () => { if (swarm) swarm.pointer = null; };
    wake.current = start;

    // Le moteur se charge après le texte et la photo.
    import("./swarm").then(({ Swarm }) => {
      if (gone) return;
      try {
        const cores = navigator.hardwareConcurrency || 4;
        swarm = new Swarm(el, innerWidth < 800 ? 1500 : cores < 4 ? 3000 : 5200, (pick() ?? blocks[0]).getBoundingClientRect());
        window.__swarm = swarm;
        start();
      } catch { /* Sans WebGL2, le site reste complet, simplement sans la nuée. */ }
    });
    addEventListener("scroll", start, { passive: true });
    addEventListener("resize", size);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("swarm", start);
    document.documentElement.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", start);
    return () => {
      gone = true; cancelAnimationFrame(frame);
      removeEventListener("scroll", start); removeEventListener("resize", size); removeEventListener("pointermove", move); removeEventListener("swarm", start);
      document.documentElement.removeEventListener("pointerleave", leave); document.removeEventListener("visibilitychange", start);
    };
  }, []);

  const toggle = () => { running.current = !on; setOn(!on); wake.current(); };
  return (
    <>
      <canvas ref={canvas} className="sky" aria-hidden="true" />
      {shown && (
        <button className="round" onClick={toggle} aria-label={on ? pause : play} title={on ? pause : play}>
          <svg viewBox="0 0 16 16" aria-hidden="true">{on ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M5 3l8 5-8 5z" />}</svg>
        </button>
      )}
    </>
  );
}
