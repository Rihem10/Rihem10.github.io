"use client";
import { useState } from "react";
import Ant from "./Ant";

const COUNT = 3;
const DURATION = 70; // secondes pour traverser l'écran

/** Trois fourmis qui suivent une trace en bas de l'accueil. */
export default function Procession({ pause, play }: { pause: string; play: string }) {
  const [running, setRunning] = useState(true);
  return (
    <div className={`procession${running ? "" : " still"}`}>
      {Array.from({ length: COUNT }, (_, i) => (
        <svg key={i} className="walker" viewBox="-16 -12 32 24" aria-hidden="true" style={{ animationDelay: `${-DURATION * (0.12 + i / COUNT)}s`, animationDuration: `${DURATION}s` }}>
          <Ant />
        </svg>
      ))}
      <div className="wrap">
        <button className="round" onClick={() => setRunning(!running)} aria-label={running ? pause : play} title={running ? pause : play}>
          <svg viewBox="0 0 16 16" aria-hidden="true">{running ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M5 3l8 5-8 5z" />}</svg>
        </button>
      </div>
    </div>
  );
}
