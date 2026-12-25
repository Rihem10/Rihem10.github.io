/**
 * Une nuée en WebGL2, sans bibliothèque.
 * Règle de base : chaque oiseau s'accorde avec ses 7 voisins les plus proches.
 * Chaque bloc [data-scene] de la page donne à la nuée une forme et une zone de vol.
 */
export type Scene = "free" | "principle" | "network" | "transfer" | "edi" | "bars" | "rest";
type Box = { x0: number; y0: number; x1: number; y1: number; cx: number; cy: number; w: number; h: number };
type Num = Float32Array<ArrayBuffer>;

const TAU = Math.PI * 2;
const DEPTH = 1000; // distance de la caméra, en pixels
const BARS = [0.38, 0.55, 0.46, 0.7, 0.62, 0.84, 1];
export const NODES = 5;

const VERT = `#version 300 es
in vec3 shape; in vec3 pos; in vec3 vel; in float seed;
uniform vec2 view; uniform float time; uniform float size; uniform vec4 box; uniform float flap;
out vec4 color;
void main(){
  float v = length(vel);
  vec3 f = v > 1. ? vel / v : vec3(1.,0.,0.);
  vec3 r = normalize(cross(f, vec3(.18,-.92,.36)));
  vec3 u = cross(r, f);
  float beat = flap * sin(time * (9. + seed * 5.) + seed * 40.) * .85 + .15;
  float wing = abs(shape.y);
  vec3 p = pos + size * (f * shape.x + r * shape.y * cos(beat) + u * (wing * sin(beat) + shape.z));
  float k = ${DEPTH}. / (${DEPTH}. - p.z);
  vec2 c = view * .5;
  vec2 s = c + (p.xy - c) * k;
  gl_Position = vec4(s.x / c.x - 1., 1. - s.y / c.y, 0., 1.);
  vec2 d = max(max(box.xy - s, s - box.zw), 0.);
  float inside = 1. - smoothstep(4., 46., length(d));
  float near = clamp((p.z + 130.) / 260., 0., 1.);
  vec3 wine = vec3(.478,.122,.239), dark = vec3(.21,.055,.115);
  color = vec4(mix(wine, dark, near * .55 + wing * .25 * (1. - beat)), mix(.07, .32 + .68 * near, inside));
}`;
const FRAG = `#version 300 es
precision mediump float; in vec4 color; out vec4 o; void main(){ o = vec4(color.rgb * color.a, color.a); }`;

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

export class Swarm {
  readonly n: number;
  scene: Scene = "free";
  box: Box;
  linked = true; // l'information circule entre voisins
  coordination = 1;
  pointer: { x: number; y: number } | null = null;
  w = 0; h = 0;
  top = 0; // hauteur du menu, au-dessus du canvas
  t = 20;
  private p: Num; private v: Num; private a: Num; private r: Num; private s: Num;
  private near: Int32Array; private turn = 0;
  private gl: WebGL2RenderingContext; private u: Record<string, WebGLUniformLocation | null> = {};
  private bp: WebGLBuffer; private bv: WebGLBuffer;

  constructor(private canvas: HTMLCanvasElement, n: number, box: DOMRect) {
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true });
    if (!gl) throw new Error("WebGL2 indisponible");
    this.gl = gl; this.n = n;
    this.p = new Float32Array(n * 3); this.v = new Float32Array(n * 3); this.a = new Float32Array(n * 3);
    this.r = new Float32Array(n * 3); this.s = new Float32Array(n); this.near = new Int32Array(n * 7).fill(-1);
    for (let i = 0; i < n; i++) {
      this.s[i] = Math.random();
      for (let k = 0; k < 3; k++) this.r[i * 3 + k] = (Math.random() + Math.random() + Math.random()) / 1.5 - 1;
    }
    const program = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) ?? "shader");
      gl.attachShader(program, sh);
    }
    gl.linkProgram(program); gl.useProgram(program);
    for (const k of ["view", "time", "size", "box", "flap"]) this.u[k] = gl.getUniformLocation(program, k);
    // Un oiseau : corps effilé, puis deux ailes en flèche.
    const bird = new Float32Array([1.1, 0, 0, -1, 0.16, 0, -1, -0.16, 0, 0.35, 0, 0.03, -0.35, 0, 0.03, -0.75, 1.25, 0, 0.35, 0, 0.03, -0.35, 0, 0.03, -0.75, -1.25, 0]);
    const attr = (name: string, data: Num, size: number, per: number, usage: number) => {
      const b = gl.createBuffer(), l = gl.getAttribLocation(program, name);
      gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, usage);
      gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(l, per);
      return b;
    };
    attr("shape", bird, 3, 0, gl.STATIC_DRAW);
    this.bp = attr("pos", this.p, 3, 1, gl.DYNAMIC_DRAW);
    this.bv = attr("vel", this.v, 3, 1, gl.DYNAMIC_DRAW);
    attr("seed", this.s, 1, 1, gl.STATIC_DRAW);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    this.resize();
    this.box = this.toBox(box);
    // Entrée en scène : la nuée arrive par la droite de l'écran.
    for (let i = 0; i < n; i++) {
      this.p[i * 3] = this.w + 60 + this.s[i] * this.w * 0.55;
      this.p[i * 3 + 1] = this.box.cy + this.r[i * 3 + 1] * this.box.h * 0.4;
      this.p[i * 3 + 2] = this.r[i * 3 + 2] * 120;
      this.v[i * 3] = -420;
    }
  }

  private toBox(r: DOMRect): Box {
    const y = r.top - this.top;
    return { x0: r.left, y0: y, x1: r.right, y1: y + r.height, cx: r.left + r.width / 2, cy: y + r.height / 2, w: r.width, h: r.height };
  }

  resize() {
    const ratio = Math.min(2, devicePixelRatio || 1);
    this.top = this.canvas.getBoundingClientRect().top;
    this.w = this.canvas.clientWidth; this.h = this.canvas.clientHeight;
    this.canvas.width = this.w * ratio; this.canvas.height = this.h * ratio;
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }

  /** Attache la nuée à un bloc de la page. `dy` : défilement depuis la dernière image. */
  follow(scene: Scene, rect: DOMRect, dy: number) {
    const changed = scene !== this.scene;
    this.scene = scene; this.box = this.toBox(rect);
    for (let i = 1; i < this.p.length; i += 3) {
      this.p[i] -= dy;
      if (changed) this.p[i] = clamp(this.p[i], -160, this.h + 160);
    }
  }

  /** Place tout le monde directement (mouvement réduit). */
  settle() {
    const g: [number, number, number] = [0, 0, 0], q: [number, number, number] = [0, 0, 0];
    for (let i = 0; i < this.n; i++) {
      this.goal(i, g, this.t); this.goal(i, q, this.t + 0.1);
      for (let k = 0; k < 3; k++) { this.p[i * 3 + k] = g[k]; this.v[i * 3 + k] = (q[k] - g[k]) * 10 + (k ? 0 : 2); }
    }
    this.coordination = this.linked ? 1 : 0;
  }

  /** Où l'oiseau i devrait se trouver à l'instant t. */
  private goal(i: number, g: [number, number, number], t: number) {
    const B = this.box, s = this.s[i], rx = this.r[i * 3], ry = this.r[i * 3 + 1], rz = this.r[i * 3 + 2];
    const small = B.w < 600 ? 0.62 : 1;
    switch (this.scene) {
      case "network": {
        const k = i % NODES, a = -Math.PI / 2 + (k * TAU) / NODES;
        const nx = Math.cos(a) * B.w * 0.36, ny = Math.sin(a) * B.h * 0.35, nz = Math.sin(a) * -60;
        if (i % 3 === 0) {
          const hub = i % 2 === 0, R = (hub ? 46 : 27) * small, w = t * (hub ? 0.5 : 0.8) + s * TAU, lat = ry * 1.2;
          g[0] = B.cx + (hub ? 0 : nx) + Math.cos(w) * Math.cos(lat) * R;
          g[1] = B.cy + (hub ? 0 : ny) + Math.sin(lat) * R;
          g[2] = (hub ? 0 : nz) + Math.sin(w) * Math.cos(lat) * R;
        } else {
          const m = (s + t * 0.055) % 1, out = m < 0.5, e = out ? m * 2 : 2 - m * 2, f = 0.14 + e * 0.78;
          const side = (out ? 1 : -1) * Math.sin(f * Math.PI) * 15 * small, len = Math.hypot(nx, ny);
          g[0] = B.cx + nx * f - (ny / len) * side + rx * 5;
          g[1] = B.cy + ny * f + (nx / len) * side + ry * 5;
          g[2] = nz * f + rz * 14;
        }
        return;
      }
      case "transfer": {
        const X = B.w * 0.4, side = i % 2 ? 1 : -1;
        if (i % 5 < 2) {
          const R = Math.min(62, B.h * 0.2) * small * (0.75 + 0.25 * Math.abs(rz)), w = t * 0.45 + s * TAU, lat = ry * 1.3;
          g[0] = B.cx + side * X + Math.cos(w) * Math.cos(lat) * R; g[1] = B.cy + Math.sin(lat) * R; g[2] = Math.sin(w) * Math.cos(lat) * R;
        } else {
          const m = (s + t * 0.05) % 1, go = m < 0.72, f = go ? m / 0.72 : 1 - (m - 0.72) / 0.28;
          const lift = Math.sin(f * Math.PI) * B.h * (go ? -0.34 : 0.26);
          const fat = go ? 15 : 7;
          g[0] = B.cx - X + 2 * X * f; g[1] = B.cy + lift + ry * fat * small; g[2] = rz * fat + Math.sin(f * Math.PI) * (go ? 90 : -60);
        }
        return;
      }
      case "edi": {
        const X = B.w * 0.39, side = i % 2 ? 1 : -1, W = Math.min(96, B.w * 0.11), H = B.h * 0.32;
        if (i % 2 ? i % 4 === 1 : i % 4 === 0) {
          // Contour d'un écran ERP, parcouru en continu, avec trois lignes de données.
          const m = (s + t * 0.03) % 1;
          if (i % 12 < 7) {
            const q = m * 4, e = q % 1, c = Math.floor(q);
            g[0] = B.cx + side * X + (c === 0 ? -W + 2 * W * e : c === 1 ? W : c === 2 ? W - 2 * W * e : -W);
            g[1] = B.cy + (c === 0 ? -H : c === 1 ? -H + 2 * H * e : c === 2 ? H : H - 2 * H * e);
          } else {
            g[0] = B.cx + side * X - W * 0.62 + W * 1.24 * s + rx * 3; g[1] = B.cy + ((Math.floor(i / 12) % 3) - 1) * H * 0.48 + Math.sin(t + s * 9) * 2;
          }
          g[2] = rz * 6;
        } else {
          const order = i % 3 > 0, lane = (order ? -1 : 1) * B.h * 0.14, f = (s + t * 0.09) % 1;
          // Les messages voyagent par paquets, comme des IDocs.
          const pack = Math.floor(f * 6), e = (pack + 0.5 + ((f * 6) % 1 - 0.5) * 0.62) / 6, x = order ? e : 1 - e;
          g[0] = B.cx - (X - W - 14) + 2 * (X - W - 14) * x; g[1] = B.cy + lane + ry * 11 * small; g[2] = rz * 18 + 30;
        }
        return;
      }
      case "bars": {
        const total = BARS.reduce((a, b) => a + b, 0);
        let m = ((i * 0.61803) % 1) * total, k = 0;
        while (k < BARS.length - 1 && m > BARS[k]) m -= BARS[k++];
        const gap = (B.w * 0.8) / BARS.length, grow = 1 + 0.05 * Math.sin(t * 0.7 + k), H = B.h * 0.78 * BARS[k] * grow;
        g[0] = B.cx - B.w * 0.4 + gap * (k + 0.5) + (s - 0.5) * gap * 0.62 + Math.cos(t * 1.1 + i) * 2.5;
        g[1] = B.y1 - B.h * 0.1 - ((i * 0.75488) % 1) * H + Math.sin(t * 1.1 + i) * 2.5; g[2] = rz * 34;
        return;
      }
      case "rest": {
        const f = s * 2 - 1;
        g[0] = B.cx + f * B.w * 0.49; g[1] = B.cy + (1 - f * f) * B.h * 0.24 + ry * 3; g[2] = rz * 5;
        return;
      }
      default: {
        // Un ruban vivant : épaisseur et courbure changent sans arrêt.
        const k = s * 2 - 1, L = B.w * 0.38, H = Math.min(B.h * 0.46, 230), wide = B.w > 700;
        const a = Math.sin(t * 0.13) * (wide ? 0.12 : 0.3), bend = Math.sin(k * 2.4 + t * 0.42) * H * 0.5;
        const fat = H * (0.2 + 0.6 * Math.sin(k * 1.9 + t * 0.3) ** 2) * (1.1 - 0.55 * k * k);
        const lx = k * L * (0.95 + 0.2 * Math.sin(t * 0.21)) + rx * fat * 0.8, ly = bend + ry * fat;
        g[0] = clamp(B.cx + Math.sin(t * 0.17) * L * 0.16 + lx * Math.cos(a) - ly * Math.sin(a) * 0.7, B.x0 + 24, B.x1 - 24);
        // Limite douce : la nuée s'aplatit en approchant du bord, sans jamais être coupée.
        const hh = B.h / 2 - 36;
        g[1] = B.cy + hh * Math.tanh((Math.sin(t * 0.23 + 1) * H * 0.12 + lx * Math.sin(a) * 0.62 + ly * Math.cos(a)) / hh);
        g[2] = Math.sin(k * 2 + t * 0.35) * 110 + rz * fat;
      }
    }
  }

  /** Cherche les 7 voisins (un tiers des oiseaux par image) et calcule l'accord avec eux. */
  private neighbours() {
    const { p, v, n } = this, C = 26, cols = 512, grid = new Map<number, number[]>();
    for (let i = 0; i < n; i++) {
      const k = (Math.floor(p[i * 3 + 1] / C) + 64) * cols + Math.floor(p[i * 3] / C) + 64, c = grid.get(k);
      if (c) c.push(i); else grid.set(k, [i]);
    }
    const bd = new Float32Array(7), bi = new Int32Array(7);
    let sum = 0, count = 0;
    this.turn = (this.turn + 1) % 3;
    for (let i = this.turn; i < n; i += 3) {
      const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2];
      bd.fill(1e9); bi.fill(-1);
      const base = (Math.floor(y / C) + 64) * cols + Math.floor(x / C) + 64;
      for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) {
        const c = grid.get(base + a * cols + b);
        if (!c) continue;
        for (let m = 0, step = Math.max(1, c.length >> 4); m < c.length; m += step) {
          const j = c[m];
          if (j === i) continue;
          const d = (p[j * 3] - x) ** 2 + (p[j * 3 + 1] - y) ** 2 + (p[j * 3 + 2] - z) ** 2;
          if (d < bd[6]) { let k = 6; while (k > 0 && bd[k - 1] > d) { bd[k] = bd[k - 1]; bi[k] = bi[k - 1]; k--; } bd[k] = d; bi[k] = j; }
        }
      }
      const m = [0, 0, 0, 0, 0, 0, 0, 0, 0];
      let c = 0;
      for (; c < 7 && bi[c] >= 0; c++) {
        const j = bi[c] * 3, f = Math.max(0, 1 - Math.sqrt(bd[c]) / 11);
        for (let k = 0; k < 3; k++) { m[k] += p[j + k]; m[3 + k] += v[j + k]; m[6 + k] += (p[i * 3 + k] - p[j + k]) * f; }
      }
      const free = this.scene === "free" || this.scene === "principle";
      const align = !free ? 0.2 : this.linked ? 1.9 : 0, join = free && this.linked ? 0.8 : 0;
      for (let k = 0; k < 3; k++) this.a[i * 3 + k] = c ? (m[3 + k] / c - v[i * 3 + k]) * align + (m[k] / c - p[i * 3 + k]) * join + m[6 + k] * 11 : 0;
      const l = Math.hypot(m[3], m[4], m[5]) * Math.hypot(v[i * 3], v[i * 3 + 1], v[i * 3 + 2]);
      if (c > 2 && l > 0) { sum += (m[3] * v[i * 3] + m[4] * v[i * 3 + 1] + m[5] * v[i * 3 + 2]) / l; count++; }
    }
    if (count) this.coordination += (Math.max(0, sum / count) - this.coordination) * 0.06;
  }

  step(dt: number) {
    this.t += dt;
    this.neighbours();
    const { p, v, a, box: B, pointer: m } = this, g: [number, number, number] = [0, 0, 0], q: [number, number, number] = [0, 0, 0];
    const free = this.scene === "free" || this.scene === "principle", lost = free && !this.linked;
    for (let i = 0; i < this.n; i++) {
      const o = i * 3;
      let ax = a[o], ay = a[o + 1], az = a[o + 2], top = 190;
      if (lost) {
        // Sans information, chacun suit sa propre direction.
        const w = this.t * (1 + this.s[i] * 1.6) * (i % 2 ? 1 : -1) + i * 2.4;
        ax += Math.cos(w) * 420 + (B.cx - p[o]) * 0.05; ay += Math.sin(w) * 420 + (B.cy - p[o + 1]) * 0.05; az += -p[o + 2] * 0.4;
        top = 95;
      } else {
        this.goal(i, g, this.t);
        const dx = g[0] - p[o], dy = g[1] - p[o + 1], dz = g[2] - p[o + 2], far = Math.hypot(dx, dy) > 260;
        if (free) { const k = far ? 3 : 1.25; ax += dx * k; ay += dy * k; az += dz * k; top = far ? 620 : 190; }
        else {
          this.goal(i, q, this.t + 0.05);
          const jump = Math.abs(q[0] - g[0]) > 40 || Math.abs(q[1] - g[1]) > 40, e = jump ? 0 : 20;
          ax = ax * 0.6 + dx * 20 - (v[o] - (q[0] - g[0]) * e) * 7; ay = ay * 0.6 + dy * 20 - (v[o + 1] - (q[1] - g[1]) * e) * 7; az = az * 0.6 + dz * 20 - (v[o + 2] - (q[2] - g[2]) * e) * 7;
          top = 760;
        }
      }
      if (free) {
        if (p[o] < B.x0) ax += (B.x0 - p[o]) * 40; else if (p[o] > B.x1) ax += (B.x1 - p[o]) * 40;
        if (p[o + 1] < B.y0) ay += (B.y0 - p[o + 1]) * 40; else if (p[o + 1] > B.y1) ay += (B.y1 - p[o + 1]) * 40;
      }
      if (m) {
        const dx = p[o] - m.x, dy = p[o + 1] - m.y, d = Math.hypot(dx, dy) + 1;
        if (d < 120) { const f = (1 - d / 120) * (free ? 1600 : 3200); ax += (dx / d) * f; ay += (dy / d) * f; az += f * 0.3; }
      }
      let vx = v[o] + ax * dt, vy = v[o + 1] + ay * dt, vz = v[o + 2] + az * dt;
      const sp = Math.hypot(vx, vy, vz) + 0.01, k = sp > top ? Math.max(top / sp, 0.9) : free && sp < 46 ? 46 / sp : 1;
      vx *= k; vy *= k; vz *= k;
      v[o] = vx; v[o + 1] = vy; v[o + 2] = vz;
      p[o] += vx * dt; p[o + 1] += vy * dt; p[o + 2] = clamp(p[o + 2] + vz * dt, -260, 260);
    }
  }

  draw(time: number, flap = 1) {
    const { gl, u, box: B } = this;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bp); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.p);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bv); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.v);
    gl.uniform2f(u.view, this.w, this.h); gl.uniform1f(u.time, time % 1000); gl.uniform1f(u.flap, this.scene === "rest" ? 0.25 * flap : flap);
    gl.uniform1f(u.size, this.w < 800 ? 3.1 : 4.3); gl.uniform4f(u.box, B.x0, B.y0, B.x1, B.y1);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, 9, this.n);
  }

  /** Part de la nuée posée hors de sa zone (utilisé par les tests). */
  outside() {
    const B = this.box; let c = 0;
    for (let i = 0; i < this.n; i++) if (this.p[i * 3] < B.x0 - 30 || this.p[i * 3] > B.x1 + 30 || this.p[i * 3 + 1] < B.y0 - 30 || this.p[i * 3 + 1] > B.y1 + 30) c++;
    return c / this.n;
  }
}
