"use client";
import { useEffect, useRef, useState } from "react";
import Ant from "./Ant";
import { nav, ui, hero, type Lang } from "./content";

export default function Header({ lang }: { lang: Lang }) {
  const bar = useRef<HTMLElement>(null);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.current?.style.setProperty("--p", String(max > 0 ? Math.min(1, scrollY / max) : 0));
      let id = "";
      for (const n of nav) if ((document.getElementById(n.id)?.getBoundingClientRect().top ?? 1e9) < innerHeight * 0.4) id = n.id;
      if (max - scrollY < 4) id = "contact";
      setActive(id);
    };
    const on = () => { frame ||= requestAnimationFrame(update); };
    update();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(frame); };
  }, []);

  return (
    <header ref={bar} className="bar" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="wrap bar-in">
        <a className="brand" href="#top">
          <svg viewBox="-16 -12 32 24" aria-hidden="true"><Ant /></svg>
          <span><b>Rihem Ben Othmen</b><small>{ui.role[lang]}</small></span>
        </a>
        <button className="btn small burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{ui.menu[lang]}</button>
        <nav id="menu" className={open ? "open" : ""}>
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? "location" : undefined} onClick={() => setOpen(false)}>{n.label[lang]}</a>
          ))}
          <a className="btn small" href="/CV.pdf">{hero.cv[lang]}</a>
          <a className="btn small" href={lang === "fr" ? "/en/" : "/"} hrefLang={lang === "fr" ? "en" : "fr"} aria-label={lang === "fr" ? "English version" : "Version française"}>{lang === "fr" ? "EN" : "FR"}</a>
        </nav>
      </div>
      <div className="progress" aria-hidden="true"><i /></div>
    </header>
  );
}
