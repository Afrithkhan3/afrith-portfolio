import { motion, useScroll, useSpring } from "framer-motion";

/** Thin gold bar at the top of the viewport that fills as the page scrolls. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, mass: 0.3 });
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left pointer-events-none"
      style={{
        scaleX,
        background: "linear-gradient(90deg, var(--gold), var(--gold2), var(--gold))",
        boxShadow: "0 0 10px rgba(200,169,110,0.6)",
      }}
    />
  );
}
