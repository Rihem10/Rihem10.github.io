"use client";
import { useEffect, useState } from "react";
import { projects, ui, type Lang } from "./content";

function Art({ kind }: { kind: "edi" | "pm" }) {
  if (kind === "edi")
    return (
      <svg className="art" viewBox="0 0 260 84" aria-hidden="true">
        <rect x="2" y="12" width="62" height="60" rx="4" /><path d="M14 28h38M14 40h26M14 52h32" />
        <rect x="196" y="12" width="62" height="60" rx="4" /><path d="M208 28h38M208 40h26M208 52h32" />
        <path className="dash" d="M72 32h116M72 54h116" />
        <g className="msg go"><rect x="74" y="24" width="24" height="16" rx="2" /><path d="M74 26l12 8 12-8" /></g>
        <g className="msg back"><rect x="162" y="46" width="24" height="16" rx="2" /><path d="M168 54l4 4 8-8" /></g>
      </svg>
    );
  return (
    <svg className="art" viewBox="0 0 260 84" aria-hidden="true">
      <path d="M10 70a42 42 0 0 1 84 0" /><path className="needle" d="M52 70V38" /><circle className="full" cx="52" cy="70" r="4" />
      <path d="M124 72h132" />
      {[30, 44, 24, 52, 36, 18].map((h, i) => <rect key={i} className={i === 3 ? "full" : ""} x={130 + i * 21} y={72 - h} width="13" height={h} />)}
    </svg>
  );
}

export default function Projects({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState<string | null>(null);
  const l = projects.labels;

  useEffect(() => {
    // Un lien direct (#projet-edi) ouvre le dossier correspondant.
    const read = () => {
      const p = projects.items.find((x) => `#${x.id}` === location.hash);
      if (p) { setOpen(p.id); requestAnimationFrame(() => document.getElementById("projets")?.scrollIntoView()); }
    };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);

  const toggle = (id: string) => {
    const next = open === id ? null : id;
    setOpen(next);
    if (next) requestAnimationFrame(() => document.getElementById("dossier")?.scrollIntoView({ block: innerWidth < 800 ? "start" : "nearest" }));
  };
  const current = projects.items.find((p) => p.id === open);
  return (
    <>
      <div className="cards">
        {projects.items.map((p, i) => (
          <article key={p.id} className={`card${open === p.id ? " on" : ""}`}>
            <div className="card-top"><span className="num">0{i + 1}</span><span className="state">{ui.online[lang]}</span></div>
            <Art kind={p.art} />
            <h3>{p.name[lang]}</h3>
            <p>{p.sub[lang]}</p>
            <p className="key"><b>{p.n}</b>{p.nl[lang]}</p>
            <ul className="tags">{p.tags.map((x) => <li key={x}>{x}</li>)}</ul>
            <div className="acts">
              <a className="btn full" href={p.demo}>{l.demo[lang]}</a>
              <button className="btn" aria-expanded={open === p.id} aria-controls="dossier" onClick={() => toggle(p.id)}>{(open === p.id ? ui.closeCase : ui.openCase)[lang]}</button>
            </div>
          </article>
        ))}
      </div>
      <div id="dossier" aria-live="polite">
        {current && (
          <div className="case" key={current.id}>
            <div>
              <h3>{current.name[lang]}</h3>
              <dl>
                <dt>{l.problem[lang]}</dt><dd>{current.problem[lang]}</dd>
                <dt>{l.built[lang]}</dt><dd>{current.built[lang]}</dd>
                <dt>{l.limits[lang]}</dt><dd>{current.limits[lang]}</dd>
              </dl>
              <p className="muted">{current.stack}</p>
              <p><a href={current.code}>{l.code[lang]}</a></p>
            </div>
            <a href={current.demo} aria-label={`${l.demo[lang]} : ${current.name[lang]}`}><img src={current.img} width="1400" height="916" alt={current.alt[lang]} /></a>
          </div>
        )}
      </div>
    </>
  );
}
