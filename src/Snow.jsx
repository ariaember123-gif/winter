import { useEffect, useRef } from "react";

// Canvas snowfall: depth layers, drift, cursor wind, click bursts, scroll-driven density.
export default function Snow() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, ctx = c.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = matchMedia("(max-width: 700px)").matches;
    const MAX = reduce ? 60 : mobile ? 70 : 170;
    let w, h, dpr, raf, last = 0, wind = 0, windT = 0, running = true;
    const flakes = [], bursts = [];
    const mk = (init) => {
      const z = Math.random(); // 0 far -> 1 near
      return { x: Math.random() * w, y: init ? Math.random() * h : -10, z,
        r: 0.6 + z * 2.4, vy: 14 + z * 55, ph: Math.random() * 6.28,
        o: 0.25 + z * 0.65, on: Math.random() };
    };
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      flakes.length = 0;
      for (let i = 0; i < MAX; i++) flakes.push(mk(true));
    };
    const draw = (t) => {
      raf = requestAnimationFrame(draw);
      const dt = Math.min((t - last) / 1000 || 0.016, 0.05); last = t;
      const dens = window.__snowDensity ?? 0.6;
      wind += (windT - wind) * 0.04; windT *= 0.96;
      ctx.clearRect(0, 0, w, h);
      const n = Math.floor(MAX * (0.35 + dens * 0.65));
      for (let i = 0; i < n; i++) {
        const f = flakes[i];
        f.ph += dt * (0.6 + f.z);
        f.y += f.vy * dt; f.x += (Math.sin(f.ph) * 14 + wind * (0.3 + f.z)) * dt;
        if (f.y > h + 10 || f.x < -20 || f.x > w + 20) Object.assign(f, mk(false), { x: Math.random() * w });
        if (f.z < 0.3) { ctx.shadowBlur = 4; } else ctx.shadowBlur = 0; // depth blur on far flakes
        ctx.shadowColor = "#bfe6ff";
        ctx.globalAlpha = f.o * (f.z < 0.3 ? 0.7 : 1);
        ctx.fillStyle = "#e9f6ff";
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
      }
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i]; b.life -= dt;
        if (b.life <= 0) { bursts.splice(i, 1); continue; }
        b.vy += 120 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
        ctx.shadowBlur = 6; ctx.globalAlpha = Math.min(1, b.life * 1.5);
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    };
    const drawStatic = () => { // reduced motion: one still frame
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = "#e9f6ff";
      flakes.forEach((f) => { ctx.globalAlpha = f.o * 0.7; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill(); });
    };
    let lastX = 0;
    const move = (e) => { windT = Math.max(-260, Math.min(260, (e.clientX - lastX) * 12)); lastX = e.clientX; };
    const burst = (e) => {
      const { x, y } = e.detail;
      for (let i = 0; i < (mobile ? 18 : 32); i++) {
        const a = Math.random() * 6.283, s = 60 + Math.random() * 200;
        bursts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 90, r: 1 + Math.random() * 2.2, life: 0.8 + Math.random() * 0.8 });
      }
    };
    const vis = () => { running = !document.hidden; cancelAnimationFrame(raf); if (running && !reduce) raf = requestAnimationFrame(draw); };
    resize();
    if (reduce) drawStatic(); else raf = requestAnimationFrame(draw);
    addEventListener("resize", resize);
    if (!reduce) { addEventListener("pointermove", move, { passive: true }); addEventListener("snowburst", burst); }
    document.addEventListener("visibilitychange", vis);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize); removeEventListener("pointermove", move);
      removeEventListener("snowburst", burst); document.removeEventListener("visibilitychange", vis);
    };
  }, []);
  return <canvas ref={ref} className="snow" aria-hidden="true" />;
}
export const snowBurst = (x, y) => dispatchEvent(new CustomEvent("snowburst", { detail: { x, y } }));
