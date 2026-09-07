import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yFast = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -180]);
  const yMid = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -90]);
  const ySlow = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -40]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], reduceMotion ? [1, 1] : [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex h-[100svh] flex-col justify-between overflow-hidden"
    >
      {/* the single color accent on the whole site */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[10%] top-[8%] h-[520px] w-[520px] rounded-full opacity-[0.16] blur-[140px]"
        style={{ background: "linear-gradient(135deg, #D946A8, #4C7CF0)" }}
      />

      <motion.div style={{ opacity: heroOpacity }} className="flex flex-1 flex-col justify-center pl-5 sm:pl-8 md:pl-10">
        <motion.span
          style={{ y: yFast }}
          className="font-display block font-extrabold uppercase leading-[0.82] tracking-tight"
          data-text-scale
        >
          <span className="block text-[19vw] sm:text-[17vw] md:text-[15vw] lg:text-[13vw]">
            head
          </span>
        </motion.span>
        <motion.span
          style={{ y: yMid }}
          className="font-display block pl-[0.5em] font-extrabold uppercase leading-[0.82] tracking-tight"
        >
          <span className="block text-[7vw] sm:text-[6vw] md:text-[5vw] lg:text-[4.2vw]">
            2
          </span>
        </motion.span>
        <motion.span
          style={{ y: ySlow }}
          className="font-display block font-extrabold uppercase leading-[0.82] tracking-tight"
        >
          <span className="block text-[19vw] sm:text-[17vw] md:text-[15vw] lg:text-[13vw]">
            head
          </span>
        </motion.span>
      </motion.div>

      <motion.div
        style={{ opacity: heroOpacity }}
        className="flex items-end justify-between gap-6 px-5 pb-8 sm:px-8 sm:pb-10 md:px-10 md:pb-14"
      >
        <p className="max-w-[280px] text-sm leading-relaxed text-muted sm:max-w-sm sm:text-base">
          Just a gamer making things, streaming sometimes, and listening to
          music the rest of the time.
        </p>
        <div className="hidden flex-col items-center gap-2 sm:flex">
          <span className="text-[0.65rem] uppercase tracking-[0.3em] text-muted">
            scroll
          </span>
          <span className="scroll-line h-10 w-px bg-ink/30" />
        </div>
      </motion.div>
    </section>
  );
}
