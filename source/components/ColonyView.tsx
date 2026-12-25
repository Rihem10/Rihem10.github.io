"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Colony } from "./colony";

type Props = { need: string; delivery: string; share: string; block: string; unblock: string; label: string };
const CREAM = "246,247,243";

function draw(ctx: CanvasRenderingContext2D, c: Colony, time: number) {
  ctx.clearRect(0, 0, c.w, c.h);
  const max = Math.max(...c.trails);
  c.paths.forEach((pts, i) => {
    const k = c.trails[i] / max;
    ctx.beginPath();
    pts.forEach((p) => ctx.lineTo(p.x, p.y));
    ctx.setLineDash([2, 9]);
    ctx.lineCap = "round";
    ctx.lineWidth = 2;
    ctx.strokeStyle = `rgba(${CREAM},.5)`;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineWidth = 2 + k * 20;
    ctx.strokeStyle = `rgba(${CREAM},${0.02 + k * 0.17})`;
    ctx.stroke();
  });
  const s = c.w < 560 ? 0.72 : 1;
  c.walkers.forEach((a, n) => {
    const p = c.at(a);
    const g = Math.sin(time * 16 + n) * 1.6;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.a);
    ctx.scale(s, s);
    ctx.strokeStyle = ctx.fillStyle = `rgb(${CREAM})`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    for (const [x, tx, side, dir] of [[-1, -5, -1, 1], [1, 1, -1, -1], [3, 7, -1, 1], [-1, -5, 1, -1], [1, 1, 1, 1], [3, 7, 1, -1]]) {
      ctx.moveTo(x, side * 2);
      ctx.lineTo(tx + g * dir, side * 7.5);
    }
    ctx.moveTo(9, -1); ctx.lineTo(13, -4);
    ctx.moveTo(9, 1); ctx.lineTo(13, 4);
    ctx.stroke();
    for (const [x, rx, ry] of [[-7, 5, 3.4], [1, 3.4, 2], [7.2, 2.8, 2.8]]) {
      ctx.beginPath(); ctx.ellipse(x, 0, rx, ry, 0, 0, 7); ctx.fill();
    }
    ctx.restore();
  });
  const x0 = c.paths[1][0], x1 = c.paths[1][c.paths[1].length - 1];
  for (const p of [x0, x1]) { ctx.beginPath(); ctx.arc(p.x, p.y, 13, 0, 7); ctx.fillStyle = `rgb(${CREAM})`; ctx.fill(); }
  if (c.blocked) {
    const m = c.paths[1][Math.floor(c.paths[1].length / 2)];
    ctx.beginPath(); ctx.roundRect(m.x - 13, m.y - 24, 26, 48, 5);
    ctx.fillStyle = "#1d2420"; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = `rgb(${CREAM})`; ctx.stroke();
  }
}

export default function ColonyView({ need, delivery, share, block, unblock, label }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const colony = useRef<Colony | null>(null);
  const [blocked, setBlocked] = useState(false);
  const [pct, setPct] = useState(33);

  const settle = useCallback(() => {
    // Mouvement réduit : on calcule le résultat sans l'animer.
    const c = colony.current, ctx = canvas.current?.getContext("2d");
    if (!c || !ctx) return;
    for (let i = 0; i < 1800; i++) c.step(1 / 30);
    draw(ctx, c, 0);
    setPct(c.shortShare());
  }, []);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, last = 0, tick = 0, visible = false;

    const size = () => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || colony.current?.w === width) return;
      const ratio = Math.min(2, devicePixelRatio || 1);
      el.width = width * ratio; el.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const old = colony.current;
      colony.current = new Colony(width, height);
      if (old) { colony.current.trails = old.trails; colony.current.blocked = old.blocked; }
      if (still) settle(); else draw(ctx, colony.current, 0);
    };
    const loop = (now: number) => {
      const c = colony.current!;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      c.step(dt);
      draw(ctx, c, now / 1000);
      if (now - tick > 500) { tick = now; setPct(c.shortShare()); }
      frame = visible ? requestAnimationFrame(loop) : 0;
    };
    size();
    const ro = new ResizeObserver(size); ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !still;
      if (visible && !frame) { last = performance.now(); frame = requestAnimationFrame(loop); }
    });
    io.observe(el);
    return () => { cancelAnimationFrame(frame); ro.disconnect(); io.disconnect(); };
  }, [settle]);

  const toggle = () => {
    const c = colony.current;
    if (!c) return;
    c.setBlocked(!c.blocked);
    setBlocked(c.blocked);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) settle();
  };

  return (
    <div className="colony">
      <div className="stage">
        <canvas ref={canvas} role="img" aria-label={label} />
        <span className="end need">{need}</span>
        <span className="end delivery">{delivery}</span>
      </div>
      <div className="colony-bar">
        <p><strong>{pct} %</strong> {share}</p>
        <button className="btn light" onClick={toggle} aria-pressed={blocked}>{blocked ? unblock : block}</button>
      </div>
    </div>
  );
}
