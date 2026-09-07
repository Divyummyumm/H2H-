import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CirclePlay } from "lucide-react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const TILE_COUNT = 5;

function Tiles({ className = "" }: { className?: string }) {
  return (
    <>
      {Array.from({ length: TILE_COUNT }).map((_, i) => (
        <div
          key={i}
          className={`flex aspect-video w-[68vw] shrink-0 items-center justify-center border border-line sm:w-[38vw] md:w-[26vw] ${className}`}
          style={{ opacity: 1 - i * 0.08 }}
        >
          <CirclePlay size={28} strokeWidth={1.25} className="text-muted" />
        </div>
      ))}
    </>
  );
}

function Intro() {
  return (
    <div className="px-5 sm:px-8 md:px-10">
      <h2 className="font-display text-4xl font-medium uppercase text-ink sm:text-5xl">
        head2head
      </h2>
      <p className="mt-3 text-sm uppercase tracking-[0.2em] text-muted">
        youtube / gaming / streaming
      </p>
      <a
        href="https://www.youtube.com/@Head2Head143"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-block border-b border-ink/40 pb-0.5 text-sm text-ink transition-colors duration-200 hover:border-ink"
      >
        youtube.com/@Head2Head143
      </a>
    </div>
  );
}

function ScrollDrivenStream() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Move the strip left by roughly its own overflow width as the user scrolls.
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-55%"]);

  return (
    <section id="stream" ref={containerRef} className="relative h-[230vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center gap-10 overflow-hidden py-16">
        <Intro />
        <motion.div style={{ x }} className="flex gap-4 pl-5 sm:pl-8 md:pl-10">
          {/*
            Placeholder tiles — swap each for a real thumbnail/screenshot
            from the channel whenever you have one. Same aspect ratio (16:9).
          */}
          <Tiles />
        </motion.div>
      </div>
    </section>
  );
}

function StaticStream() {
  return (
    <section id="stream" className="flex flex-col gap-10 py-24">
      <Intro />
      <div className="flex gap-4 overflow-x-auto px-5 pb-2 sm:px-8 md:px-10">
        <Tiles />
      </div>
    </section>
  );
}

export default function Stream() {
  const reduceMotion = usePrefersReducedMotion();
  return reduceMotion ? <StaticStream /> : <ScrollDrivenStream />;
}
