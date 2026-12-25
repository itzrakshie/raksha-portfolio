"use client";
import { useEffect, useRef } from "react";

// Draws /raksha-cutout.webp out of thousands of dots. Move to push them, tap to blow them apart.
export default function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!, ctx = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const img = new window.Image();
    let raf = 0, visible = true, n = 0, w = 0, h = 0, dot = 2;
    let p: Float32Array, col: Uint32Array, buf: ImageData, px: Uint32Array;
    const mouse = { x: -1e4, y: -1e4 };

    function build() {
      const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.width = Math.round(r.width * dpr);
      h = canvas.height = Math.round(r.height * dpr);
      if (!w || !h) return;
      const scale = Math.min(w / img.width, h / img.height);
      const step = Math.max(3, Math.round(Math.sqrt((img.width * img.height * scale * scale) / 30000)));
      const cols = Math.floor((img.width * scale) / step), rows = Math.floor((img.height * scale) / step);
      const off = document.createElement("canvas");
      off.width = cols; off.height = rows;
      const o = off.getContext("2d", { willReadFrequently: true })!;
      o.drawImage(img, 0, 0, cols, rows);
      const d = o.getImageData(0, 0, cols, rows).data;
      const ox = Math.round((w - cols * step) / 2), oy = h - rows * step;
      const pts: number[] = [], cs: number[] = [];
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const i = (y * cols + x) * 4;
        if (d[i + 3] < 120) continue;
        const tx = ox + x * step, ty = oy + y * step;
        // x, y, vx, vy, home x, home y
        pts.push(still ? tx : Math.random() * w, still ? ty : Math.random() * h, 0, 0, tx, ty);
        const lit = (v: number) => Math.min(255, v * 1.18) | 0;
        cs.push((255 << 24) | (lit(d[i + 2]) << 16) | (lit(d[i + 1]) << 8) | lit(d[i]));
      }
      p = new Float32Array(pts); col = new Uint32Array(cs); n = cs.length; dot = step;
      buf = ctx.createImageData(w, h); px = new Uint32Array(buf.data.buffer);
      draw();
    }
    function draw() {
      px.fill(0);
      for (let i = 0; i < n; i++) {
        const x = Math.round(p[i * 6]), y = Math.round(p[i * 6 + 1]);
        if (x < 0 || y < 0 || x >= w - dot || y >= h - dot) continue;
        for (let a = 0; a < dot - 1; a++) { const s = (y + a) * w + x; px.fill(col[i], s, s + dot - 1); }
      }
      ctx.putImageData(buf, 0, 0);
    }
    function tick() {
      raf = requestAnimationFrame(tick);
      if (!visible || !n) return;
      const R = w * 0.14, R2 = R * R;
      for (let i = 0; i < n; i++) {
        const k = i * 6, dx = p[k] - mouse.x, dy = p[k + 1] - mouse.y, q = dx * dx + dy * dy;
        if (q < R2 && q > 1) { const f = (1 - q / R2) * 9 / Math.sqrt(q); p[k + 2] += dx * f; p[k + 3] += dy * f; }
        p[k + 2] = (p[k + 2] + (p[k + 4] - p[k]) * 0.01) * 0.9;
        p[k + 3] = (p[k + 3] + (p[k + 5] - p[k + 1]) * 0.01) * 0.9;
        p[k] += p[k + 2]; p[k + 1] += p[k + 3];
      }
      draw();
    }
    const at = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * (w / r.width), (e.clientY - r.top) * (h / r.height)]; };
    const move = (e: PointerEvent) => { [mouse.x, mouse.y] = at(e); };
    const leave = () => { mouse.x = mouse.y = -1e4; };
    const boom = (e: PointerEvent) => {
      if (still) return;
      const [x, y] = at(e);
      for (let i = 0; i < n; i++) {
        const k = i * 6, dx = p[k] - x, dy = p[k + 1] - y, d = Math.hypot(dx, dy) || 1;
        const f = (w * 0.09 * (0.4 + Math.random())) / (1 + d / (w * 0.25));
        p[k + 2] += (dx / d) * f; p[k + 3] += (dy / d) * f;
      }
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    let t: ReturnType<typeof setTimeout>, lastW = innerWidth;
    const resize = () => { if (innerWidth === lastW) return; lastW = innerWidth; clearTimeout(t); t = setTimeout(build, 200); };
    img.onload = () => { build(); if (!still) tick(); };
    img.src = "/raksha-cutout.webp";
    io.observe(canvas);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointerup", leave);
    canvas.addEventListener("pointercancel", leave);
    canvas.addEventListener("pointerdown", boom);
    addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); clearTimeout(t); img.onload = null;
      removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointerup", leave);
      canvas.removeEventListener("pointercancel", leave);
      canvas.removeEventListener("pointerdown", boom);
    };
  }, []);
  return <canvas ref={ref} role="img" aria-label="Portrait of Raksha made of thousands of dots" className="block h-full w-full cursor-crosshair touch-pan-y" />;
}
