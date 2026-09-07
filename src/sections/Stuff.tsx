import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export default function Stuff() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.6], reduceMotion ? [1, 1] : [0.86, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.35], reduceMotion ? [1, 1] : [0.3, 1]);
  const y = useTransform(scrollYProgress, [0, 0.6], reduceMotion ? [0, 0] : [50, 0]);

  return (
    <section id="stuff" ref={containerRef} className="relative h-[220vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center gap-10 px-5 sm:px-8 md:flex-row md:items-center md:gap-16 md:px-10">
        <div className="max-w-sm shrink-0 md:max-w-xs">
          <h2 className="font-display text-4xl font-medium lowercase text-ink sm:text-5xl">
            streamcraft
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted">
            A widget studio for stream overlays — mine and anyone else's who
            wants to use it. Built it mostly to see if I could.
          </p>
          <a
            href="https://streamcraft.h2hlovetits.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block border-b border-ink/40 pb-0.5 text-sm text-ink transition-colors duration-200 hover:border-ink"
          >
            streamcraft.h2hlovetits.in
          </a>
        </div>

        <motion.div
          style={{ scale, opacity, y }}
          className="w-full max-w-2xl border border-line"
        >
          {/* browser chrome */}
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-2 w-2 rounded-full bg-ink/25" />
            <span className="h-2 w-2 rounded-full bg-ink/25" />
            <span className="h-2 w-2 rounded-full bg-ink/25" />
            <span className="ml-3 truncate text-xs text-muted">
              streamcraft.h2hlovetits.in
            </span>
          </div>
          {/*
            Placeholder preview — swap this block for a real
            <img src="/your-streamcraft-screenshot.png" ... />
            once you have one. See README for exactly where.
          */}
          <div
            className="relative flex aspect-video items-center justify-center overflow-hidden"
            style={{
              backgroundImage:
                "linear-gradient(rgba(239,237,232,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(239,237,232,0.06) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          >
            <span className="font-display text-sm uppercase tracking-[0.25em] text-muted">
              preview coming soon
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
