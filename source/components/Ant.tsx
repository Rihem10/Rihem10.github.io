/** Fourmi dessinée tête vers la droite, centrée sur (0, 0). */
export default function Ant({ scale = 1 }: { scale?: number }) {
  return (
    <g className="ant" transform={`scale(${scale})`}>
      <g className="legs a"><path d="M-1-2-5-8M3-2 7-8M1 2 1 8" /></g>
      <g className="legs b"><path d="M1-2 1-8M-1 2-5 8M3 2 7 8" /></g>
      <path className="feelers" d="M9-1 13-4M9 1 13 4" />
      <ellipse cx="-7" rx="5" ry="3.4" />
      <ellipse cx="1" rx="3.4" ry="2" />
      <circle cx="7.2" r="2.8" />
    </g>
  );
}
