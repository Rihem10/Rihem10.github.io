"use client";
import { useEffect, useState } from "react";

/** Ouvre ou ferme tous les blocs « + » d'une section. */
export default function ExpandAll({ target, open, close }: { target: string; open: string; close: string }) {
  const [all, setAll] = useState(false);
  const blocks = () => [...document.querySelectorAll<HTMLDetailsElement>(`#${target} details`)];
  useEffect(() => {
    const sync = () => setAll(blocks().every((d) => d.open));
    const list = blocks();
    list.forEach((d) => d.addEventListener("toggle", sync));
    return () => list.forEach((d) => d.removeEventListener("toggle", sync));
  });
  return <button className="btn small expand" onClick={() => blocks().forEach((d) => (d.open = !all))}>{all ? close : open}</button>;
}
