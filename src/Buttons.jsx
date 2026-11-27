import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { CONFIG } from "./config.js";

const canHover = () => matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;

// Magnetic, frost-bordered button/link.
export function Magnetic({ href, children, onClick, className = "", target }) {
  const ref = useRef(null);
  const [pressed, setPressed] = useState(false);
  const move = (e) => {
    if (!canHover()) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ""; };
  const click = (e) => {
    if (href && !onClick) {
      e.preventDefault(); setPressed(true);
      setTimeout(() => { window.open(href, target || "_blank", "noopener,noreferrer"); setPressed(false); }, 260);
    } else onClick?.(e);
  };
  return (
    <span className="mag" ref={ref} onPointerMove={move} onPointerLeave={leave}>
      <motion.a href={href || "#"} onClick={click} className={`btn ${className}`}
        whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} animate={pressed ? { scale: [1, 0.94, 1.08], opacity: [1, 1, 0.7] } : {}}>
        <span className="btn-label">{children}</span>
        <span className="arrow" aria-hidden="true">→</span>
      </motion.a>
    </span>
  );
}

export function CopyCA() {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(CONFIG.contract); } catch {
      const t = document.createElement("textarea"); t.value = CONFIG.contract; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove();
    }
    setDone(true); setTimeout(() => setDone(false), 1800);
  };
  return (
    <motion.button className="btn copy" onClick={copy} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.95 }} aria-live="polite">
      <motion.svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {done ? <motion.path key="c" d="M5 13l4 4L19 7" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.3 }} />
          : <g key="n"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></g>}
      </motion.svg>
      <span className="btn-label">{done ? "COPIED" : "COPY CA"}</span>
      {done && <motion.i className="ring" initial={{ scale: 0.6, opacity: 0.8 }} animate={{ scale: 2.2, opacity: 0 }} transition={{ duration: 0.7 }} />}
    </motion.button>
  );
}
