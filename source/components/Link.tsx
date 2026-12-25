"use client";
import { useEffect, useState } from "react";

/** Coupe ou rétablit l'information entre les oiseaux, et affiche leur coordination. */
export default function Link({ cut, restore, label }: { cut: string; restore: string; label: string }) {
  const [linked, setLinked] = useState(true);
  const [pct, setPct] = useState<number | null>(null);
  useEffect(() => {
    const id = setInterval(() => { const s = window.__swarm; if (s?.scene === "principle") setPct(Math.round(s.coordination * 100)); }, 400);
    return () => clearInterval(id);
  }, []);
  const toggle = () => {
    const s = window.__swarm;
    if (!s) return;
    s.linked = !linked; setLinked(!linked);
    dispatchEvent(new Event("swarm"));
  };
  return (
    <div className="link-bar">
      <p><strong>{pct === null ? "–" : `${pct} %`}</strong><span>{label}</span></p>
      <button className="btn full" aria-pressed={!linked} onClick={toggle}>{linked ? cut : restore}</button>
    </div>
  );
}
