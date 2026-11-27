import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Forest from "./Forest.jsx";
import Kitten from "./Kitten.jsx";

export const introSeen = () => { try { return sessionStorage.getItem("wa-intro") === "1"; } catch { return false; } };

export default function Intro({ onDone }) {
  const [open, setOpen] = useState(true);
  const finish = () => { try { sessionStorage.setItem("wa-intro", "1"); } catch {} setOpen(false); };
  useEffect(() => { const t = setTimeout(finish, 4800); return () => clearTimeout(t); }, []);
  return (
    <AnimatePresence onExitComplete={onDone}>
      {open && (
        <motion.div className="intro" exit={{ opacity: 0 }} transition={{ duration: 0.9 }} role="presentation">
          <motion.div className="intro-world" initial={{ scale: 1, opacity: 0 }} animate={{ scale: 1.35, opacity: 1 }} transition={{ duration: 4.6, ease: "easeInOut", opacity: { duration: 1.4 } }}>
            <Forest seed={3} count={16} min={260} max={560} fill="#0b1510" />
            <motion.div className="intro-kitten" initial={{ opacity: 0, filter: "blur(10px) brightness(0)" }} animate={{ opacity: 1, filter: "blur(0px) brightness(1)" }} transition={{ delay: 2.0, duration: 1.4 }}>
              <Kitten />
            </motion.div>
          </motion.div>
          <h2 className="intro-title" aria-label="Winter">
            {"WINTER".split("").map((l, i) => (
              <motion.span key={i} initial={{ opacity: 0, filter: "blur(14px)", y: 10 }} animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{ delay: 0.9 + i * 0.14, duration: 0.8 }}>{l}</motion.span>
            ))}
          </h2>
          <motion.p className="intro-sub" initial={{ opacity: 0, letterSpacing: "0.6em" }} animate={{ opacity: 1, letterSpacing: "0.32em" }} transition={{ delay: 3.1, duration: 1.2 }}>
            YOUR WINTER ARC BEGINS
          </motion.p>
          <button className="skip" onClick={finish}>SKIP INTRO</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
