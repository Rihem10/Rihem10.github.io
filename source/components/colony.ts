/**
 * Petite optimisation par colonie de fourmis.
 * Chaque fourmi choisit un chemin selon la force de sa trace, marche à vitesse
 * constante et dépose à l'arrivée une trace inversement proportionnelle à la longueur.
 */
export type Point = { x: number; y: number; a: number };
export type Walker = { route: number; d: number; dir: 1 | -1; side: number; turned: boolean };

const ANTS = 34;
const SPEED = 0.17; // largeurs de scène par seconde
const EVAPORATION = 0.3; // part de trace perdue par seconde
const EXPLORATION = 0.3; // trace minimale : le doute reste possible
const SATURATION = 1; // trace maximale : aucune habitude n'est définitive
const STEPS = 140;

export class Colony {
  trails = [1, 1, 1];
  blocked = false;
  signalled = false; // une fourmi a rencontré l'obstacle et l'a signalé
  walkers: Walker[] = [];
  paths: Point[][] = [];
  lengths: number[] = [];

  constructor(readonly w: number, readonly h: number) {
    const x0 = w * 0.07, x1 = w * 0.93, y = h * 0.56;
    // Trois courbes de Bézier : longue (haut), courte (milieu), moyenne (bas).
    const curves = [
      [x0, y, w * 0.12, -h * 0.1, w * 0.88, -h * 0.1, x1, y],
      [x0, y, w * 0.35, h * 0.44, w * 0.62, h * 0.66, x1, y],
      [x0, y, w * 0.2, h * 1.05, w * 0.8, h * 1.05, x1, y],
    ];
    for (const c of curves) {
      const pts: Point[] = [];
      let len = 0;
      for (let i = 0; i <= STEPS; i++) {
        const t = i / STEPS, u = 1 - t;
        const x = u ** 3 * c[0] + 3 * u * u * t * c[2] + 3 * u * t * t * c[4] + t ** 3 * c[6];
        const yy = u ** 3 * c[1] + 3 * u * u * t * c[3] + 3 * u * t * t * c[5] + t ** 3 * c[7];
        const p = pts[i - 1];
        if (p) { p.a = Math.atan2(yy - p.y, x - p.x); len += Math.hypot(yy - p.y, x - p.x); }
        pts.push({ x, y: yy, a: p?.a ?? 0 });
      }
      this.paths.push(pts);
      this.lengths.push(len);
    }
    for (let i = 0; i < ANTS; i++) {
      const route = i % 3;
      this.walkers.push({ route, d: Math.random() * this.lengths[route], dir: i % 2 ? 1 : -1, side: (Math.random() - 0.5) * 7, turned: false });
    }
  }

  setBlocked(value: boolean) {
    this.blocked = value;
    this.signalled = false;
    // Chemin rouvert : la colonie compare de nouveau les trois chemins.
    if (!value) this.trails = [1, 1, 1];
  }

  private choose() {
    // Force de la trace, pondérée par la longueur : la règle classique de l'algorithme.
    const weight = this.trails.map((v, i) => v ** 2 / this.lengths[i] ** 8);
    if (this.blocked && this.signalled) weight[1] *= 0.03;
    let r = Math.random() * (weight[0] + weight[1] + weight[2]);
    for (let i = 0; i < 3; i++) if ((r -= weight[i]) <= 0) return i;
    return 1;
  }

  step(dt: number) {
    const v = SPEED * this.w;
    const best = Math.min(...this.lengths);
    this.trails = this.trails.map((x) => Math.max(EXPLORATION, x * (1 - EVAPORATION * dt)));
    for (const a of this.walkers) {
      const len = this.lengths[a.route];
      const before = a.d;
      a.d += a.dir * v * dt;
      const mid = len / 2;
      if (this.blocked && a.route === 1 && (before - mid) * (a.d - mid) <= 0) {
        // Obstacle : demi-tour, et la trace perd de sa valeur.
        a.dir = a.dir === 1 ? -1 : 1;
        a.d = before;
        a.turned = true;
        this.signalled = true;
        this.trails[1] = Math.max(EXPLORATION, this.trails[1] * 0.8);
      }
      if (a.d >= len || a.d <= 0) {
        if (!a.turned) this.trails[a.route] = Math.min(SATURATION, this.trails[a.route] + 0.1 * (best / len) ** 4);
        const end = a.d >= len;
        a.route = this.choose();
        a.d = end ? this.lengths[a.route] : 0;
        a.dir = end ? -1 : 1;
        a.turned = false;
      }
    }
  }

  at(a: Walker) {
    const f = Math.min(1, Math.max(0, a.d / this.lengths[a.route])) * STEPS;
    const p = this.paths[a.route][Math.min(STEPS - 1, Math.floor(f))];
    return { x: p.x - Math.sin(p.a) * a.side, y: p.y + Math.cos(p.a) * a.side, a: a.dir === 1 ? p.a : p.a + Math.PI };
  }

  shortShare() {
    return Math.round((100 * this.walkers.filter((a) => a.route === 1).length) / this.walkers.length);
  }
}
