import { motion } from "framer-motion";
import type { ElementType, ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  scale?: number;
  viewportMargin?: string;
}

/**
 * Reveals its children once when they scroll into view.
 * Wraps whatever element type you pass via `as` (default: div).
 */
export default function FadeIn({
  children,
  as = "div",
  className = "",
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  scale = 1,
  viewportMargin = "50px",
}: FadeInProps) {
  const MotionTag = motion.create(as as ElementType);

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, x, y, scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: viewportMargin, amount: 0 }}
      transition={{
        delay,
        duration,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      {children}
    </MotionTag>
  );
}
