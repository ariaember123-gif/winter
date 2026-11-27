import { useMemo } from "react";
// Procedural pine silhouettes (deterministic), one <svg> per depth layer.
const rng = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
export default function Forest({ seed = 1, count = 14, min = 220, max = 520, fill = "#09100c", className = "" }) {
  const paths = useMemo(() => {
    const r = rng(seed * 997 + 13); const out = [];
    for (let i = 0; i < count; i++) {
      const x = (i / count) * 1700 - 50 + r() * 60, h = min + r() * (max - min), w = h * 0.34, base = 600;
      let d = "";
      for (let t = 0; t < 4; t++) {
        const y0 = base - h * (0.12 + t * 0.2), y1 = y0 - h * 0.34, ww = w * (1 - t * 0.2);
        d += `M${x - ww},${y0} L${x},${y1} L${x + ww},${y0} Z `;
      }
      d += `M${x - 4},${base} L${x - 4},${base - h * 0.15} L${x + 4},${base - h * 0.15} L${x + 4},${base} Z`;
      out.push(d);
    }
    return out.join(" ");
  }, [seed, count, min, max]);
  return (
    <svg className={`forest ${className}`} viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d={paths} fill={fill} />
    </svg>
  );
}
