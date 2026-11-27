import { useEffect, useRef, useState } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { CONFIG } from "./config.js";
import { snowBurst } from "./Snow.jsx";

const MSGS = ["STAY COLD.", "WINTER ARC.", "LOCK IN.", "NO MELT."];

export default function Kitten({ className = "", ghost = false }) {
  const root = useRef(null), eyeL = useRef(null), eyeR = useRef(null), img = useRef(null);
  const ctl = useAnimationControls();
  const [msgs, setMsgs] = useState([]);
  const reduce = useRef(matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    if (reduce.current) return;
    const move = (e) => {
      const r = root.current?.getBoundingClientRect(); if (!r) return;
      const dx = (e.clientX - (r.left + r.width / 2)) / innerWidth;
      const dy = (e.clientY - (r.top + r.height * 0.35)) / innerHeight;
      const ex = Math.max(-1, Math.min(1, dx * 3)), ey = Math.max(-1, Math.min(1, dy * 3));
      [eyeL.current, eyeR.current].forEach((p) => p && (p.style.transform = `translate(${ex * 4}px, ${ey * 3}px)`));
      if (img.current) img.current.style.transform = `translate(${dx * 14}px, ${dy * 8}px) rotate(${dx * 2.5}deg)`;
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);

  const poke = (e) => {
    const r = root.current.getBoundingClientRect();
    const x = e.clientX ?? r.left + r.width / 2, y = e.clientY ?? r.top + r.height / 3;
    snowBurst(x, y);
    const id = Math.random();
    setMsgs((m) => [...m, { id, t: MSGS[Math.floor(Math.random() * MSGS.length)], x: x - r.left, y: y - r.top }]);
    setTimeout(() => setMsgs((m) => m.filter((q) => q.id !== id)), 1400);
    if (!reduce.current) ctl.start({ y: [0, -10, 0], rotate: [0, -1.5, 0], transition: { duration: 0.55, ease: "easeOut" } });
  };

  return (
    <div ref={root} className={`kitten ${ghost ? "ghost" : ""} ${className}`}>
      <motion.button className="kitten-hit" animate={ctl} onClick={poke} aria-label="Pet the kitten">
        {ghost ? <span className="ghost-fill" /> : CONFIG.kittenSrc ? (
          <img ref={img} src={CONFIG.kittenSrc} alt="The Winter kitten" draggable="false" />
        ) : (
          <svg viewBox="0 0 300 380" role="img" aria-label="The Winter kitten (placeholder)">
            <defs>
              <radialGradient id="rim" cx="50%" cy="30%" r="70%"><stop offset="0" stopColor="#9db8a8" stopOpacity=".5" /><stop offset="1" stopColor="#9db8a8" stopOpacity="0" /></radialGradient>
            </defs>
            <g fill="#0a100c" stroke="#9db8a8" strokeOpacity=".55" strokeWidth="2">
              <path d="M70 380 C40 300 70 210 150 200 C230 210 260 300 230 380Z" />
              <path d="M215 330 C290 330 300 260 262 240 C285 290 250 300 215 300Z" />
              <circle cx="150" cy="140" r="82" />
              <path d="M82 100 L78 24 L132 70Z" /><path d="M218 100 L222 24 L168 70Z" />
            </g>
            <circle cx="150" cy="140" r="82" fill="url(#rim)" />
            <g fill="#d5e2d9">
              <ellipse cx="118" cy="140" rx="15" ry="19" /><ellipse cx="182" cy="140" rx="15" ry="19" />
            </g>
            <g fill="#030604">
              <ellipse ref={eyeL} cx="118" cy="141" rx="5" ry="13" className="pupil" />
              <ellipse ref={eyeR} cx="182" cy="141" rx="5" ry="13" className="pupil" />
            </g>
            <path d="M144 168 L156 168 L150 176Z" fill="#9db8a8" fillOpacity=".7" />
          </svg>
        )}
      </motion.button>
      {msgs.map((m) => (
        <motion.span key={m.id} className="floatmsg" style={{ left: m.x, top: m.y }}
          initial={{ opacity: 0, y: 0 }} animate={{ opacity: [0, 1, 0], y: -60 }} transition={{ duration: 1.3 }}>{m.t}</motion.span>
      ))}
    </div>
  );
}
