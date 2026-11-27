import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CONFIG } from "./config.js";
import Snow from "./Snow.jsx";
import Forest from "./Forest.jsx";
import Kitten from "./Kitten.jsx";
import Intro, { introSeen } from "./Intro.jsx";
import { Magnetic, CopyCA } from "./Buttons.jsx";

gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Words rise through a mask and un-blur as they enter the viewport.
function Words({ text, as: Tag = "h2", className = "" }) {
  return (
    <Tag className={`words ${className}`} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span className="mask" key={i} aria-hidden="true">
          <motion.span initial={reduce ? false : { y: "110%", filter: "blur(8px)", opacity: 0 }}
            whileInView={{ y: 0, filter: "blur(0px)", opacity: 1 }} viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.9, delay: i * 0.06, ease: [0.2, 0.7, 0.2, 1] }}>{w}&nbsp;</motion.span>
        </span>
      ))}
    </Tag>
  );
}
const Frost = ({ children, delay = 0 }) => (
  <motion.p className="frost" initial={reduce ? false : { opacity: 0, filter: "blur(10px)", y: 14 }}
    whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }} viewport={{ once: true, margin: "-10%" }} transition={{ duration: 1.1, delay }}>{children}</motion.p>
);

export default function App() {
  const [intro, setIntro] = useState(!reduce && !introSeen());
  const hero = useRef(null), glow = useRef(null), main = useRef(null);

  // Mouse: parallax vars + cursor glow (desktop only)
  useEffect(() => {
    if (reduce || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = hero.current;
    const move = (e) => {
      el.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
      el.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
      if (glow.current) glow.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);

  // Scroll storytelling (GSAP ScrollTrigger, scrubbed)
  useEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      const mobile = matchMedia("(max-width: 700px)").matches;
      const tl = { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 };
      gsap.to(".hero .l-banner", { scale: 1.35, yPercent: -4, scrollTrigger: tl });
      gsap.to(".hero .l-far", { yPercent: mobile ? 4 : 8, scale: 1.08, scrollTrigger: tl });
      gsap.to(".hero .l-mid", { yPercent: mobile ? 8 : 16, scale: 1.18, scrollTrigger: tl });
      gsap.to(".hero .l-near", { yPercent: mobile ? 14 : 30, scale: 1.4, scrollTrigger: tl });
      gsap.to(".hero .hero-kitten", { yPercent: -6, scale: 1.12, scrollTrigger: tl });
      gsap.to(".hero .hero-title, .hero .banner-img", { opacity: 0, yPercent: -20, scrollTrigger: { ...tl, end: "70% top" } });
      gsap.fromTo(".final .forest-wrap", { scale: 1.3 }, { scale: 1, scrollTrigger: { trigger: ".final", start: "top bottom", end: "center center", scrub: true } });
      gsap.fromTo(".mascot .spot", { opacity: 0.2, scale: 0.7 }, { opacity: 1, scale: 1, scrollTrigger: { trigger: ".mascot", start: "top 80%", end: "center center", scrub: true } });
      gsap.to(".mascot .bg-a", { yPercent: -25, scrollTrigger: { trigger: ".mascot", scrub: true } });
      gsap.to(".mascot .bg-b", { yPercent: 18, scrollTrigger: { trigger: ".mascot", scrub: true } });
      gsap.to(".community .forest-wrap", { xPercent: -4, scrollTrigger: { trigger: ".community", scrub: true } });
      // snow thickens through the journey, then eases into the closing scene
      ScrollTrigger.create({ trigger: main.current, start: "top top", end: "bottom bottom",
        onUpdate: (s) => (window.__snowDensity = 0.45 + 0.55 * Math.sin(s.progress * Math.PI * 0.9) ** 0.7 + (s.progress > 0.85 ? 0.2 : 0)) });
    }, main);
    return () => ctx.revert();
  }, []);

  const short = CONFIG.contract.length > 20 ? `${CONFIG.contract.slice(0, 6)}…${CONFIG.contract.slice(-6)}` : CONFIG.contract;

  return (
    <>
      <Snow />
      <div className="cursor-glow" ref={glow} aria-hidden="true" />
      {intro && <Intro onDone={() => setIntro(false)} />}

      <header className="nav">
        <a href="#top" className="logo">WINTER ARC</a>
        <nav aria-label="Primary"><a href="#story">Story</a><a href="#token">Token</a><a href="#community">Community</a></nav>
      </header>

      <main ref={main} id="top">
        {/* HERO */}
        <section className="hero" ref={hero}>
          <div className="layer l-far"><Forest seed={1} count={18} min={200} max={420} fill="#0b140f" /></div>
          <div className="layer l-banner" aria-hidden="false">
            <div className="banner-inner">
              <img src="/banner.jpg" alt="WINTER — a white kitten standing on a fallen log in a dark forest" className="banner-img" fetchpriority="high" />
              <div className="banner-kitten"><Kitten ghost /></div>
            </div>
          </div>
          <div className="fog fog1" /><div className="fog fog2" />
          <div className="rays" aria-hidden="true" />
          
          <h1 className="hero-title m-only" aria-label="Winter">
            {"WINTER".split("").map((l, i) => (
              <motion.span key={i} initial={reduce ? false : { opacity: 0, filter: "blur(16px)", letterSpacing: "0.5em" }}
                animate={{ opacity: 1, filter: "blur(0px)", letterSpacing: "0.14em" }} transition={{ delay: intro ? 4.9 + i * 0.1 : 0.2 + i * 0.1, duration: 1 }}>{l}</motion.span>
            ))}
          </h1>
          <div className="hero-kitten m-only"><Kitten /></div>
          <div className="layer l-near"><Forest seed={5} count={7} min={420} max={640} fill="#030604" /></div>
          <div className="hero-cta">
            <Magnetic href={CONFIG.buyUrl} className="primary">BUY {CONFIG.ticker}</Magnetic>
            <Magnetic href={CONFIG.xUrl}>JOIN ON X</Magnetic>
          </div>
          <div className="scrollhint" aria-hidden="true">scroll to go deeper</div>
        </section>

        {/* STORY */}
        <section className="story" id="story">
          <Words text="Everyone waits for spring." />
          <Frost>The ones who change do it in the cold, when nobody is watching and nothing is easy.</Frost>
          <Frost delay={0.15}>Winter is not the pause. It is the arc.</Frost>
        </section>

        {/* MASCOT */}
        <section className="mascot">
          <div className="bg-a" /><div className="bg-b" />
          <div className="spot" />
          <motion.div className="mascot-card" initial={reduce ? false : { opacity: 0, scale: 0.9, filter: "blur(14px)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }} viewport={{ once: true, margin: "-15%" }} transition={{ duration: 1.4, ease: [0.2, 0.7, 0.2, 1] }}>
            <Kitten />
          </motion.div>
          <Words text="Quiet. Watching. Unmoved." />
          <Frost>The kitten doesn’t shiver. Tap it.</Frost>
        </section>

        {/* TOKEN */}
        <section className="token" id="token">
          <Words text={`The ${CONFIG.ticker} token`} />
          <motion.div className="ca-card" initial={reduce ? false : { opacity: 0, y: 30, boxShadow: "0 0 0 rgba(170,200,182,0)" }}
            whileInView={{ opacity: 1, y: 0, boxShadow: "0 0 80px rgba(170,200,182,.22)" }} viewport={{ once: true, margin: "-15%" }} transition={{ duration: 1.2 }}>
            <span className="ca-label">Contract address</span>
            <code className="ca" title={CONFIG.contract}>{short}</code>
            <div className="ca-actions">
              <CopyCA />
              <Magnetic href={CONFIG.buyUrl} className="primary">BUY {CONFIG.ticker}</Magnetic>
            </div>
          </motion.div>
        </section>

        {/* COMMUNITY */}
        <section className="community" id="community">
          <div className="forest-wrap"><Forest seed={7} count={14} min={260} max={520} fill="#080f0b" /></div>
          <Words text="Find the others in the cold." />
          <Magnetic href={CONFIG.xUrl} className="x">Follow on X</Magnetic>
        </section>

        {/* FINAL */}
        <section className="final">
          <div className="forest-wrap"><Forest seed={9} count={20} min={300} max={620} fill="#040806" /></div>
          <Words text="WINTER ARC" as="h2" className="mega" />
          <Frost>Your winter arc begins.</Frost>
          <Magnetic href={CONFIG.buyUrl} className="primary">BUY {CONFIG.ticker}</Magnetic>
        </section>
      </main>
      <footer className="foot">© {new Date().getFullYear()} {CONFIG.ticker}. Memecoins are volatile. Nothing here is financial advice.</footer>
    </>
  );
}
