import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const ease = [0.76, 0, 0.24, 1] as [number, number, number, number];

/** Gold monogram intro: count to 100, then the curtain lifts. */
export default function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      return;
    }
    document.body.style.overflow = "hidden";
    const start = performance.now();
    const duration = 1600;
    let raf: number;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center"
          style={{ background: "#050508" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease }}
        >
          <svg width="220" height="90" viewBox="0 0 220 90" className="mb-8">
            <text
              x="50%"
              y="70"
              textAnchor="middle"
              className="preloader-mono"
              fontFamily="'Cormorant Garamond', serif"
              fontSize="78"
              fontWeight="300"
            >
              MAK
            </text>
          </svg>
          <div className="w-48 h-px relative overflow-hidden" style={{ background: "var(--border2)" }}>
            <div
              className="absolute inset-y-0 left-0"
              style={{ width: `${count}%`, background: "var(--gold)", boxShadow: "0 0 12px var(--gold)" }}
            />
          </div>
          <div className="mt-4 font-mono text-[10px] tracking-[0.3em]" style={{ color: "var(--gold)" }}>
            {String(count).padStart(3, "0")}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
