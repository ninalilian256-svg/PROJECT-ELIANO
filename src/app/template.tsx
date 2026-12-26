"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Page transition: a cyan → blue → orange sweep plus a soft rise of the incoming page.
 *
 * The DOM structure is identical for every visitor so server and client
 * markup always match. Reduced motion is handled with CSS (the sweep is
 * hidden outright) and zero-duration transitions (content appears at once),
 * never by rendering a different tree on the client.
 */
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[85] h-[3px] origin-left bg-[linear-gradient(90deg,#22e7ff,#1747ff_55%,#ff5a1f)] motion-reduce:hidden"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={
          reduce
            ? { duration: 0 }
            : { scaleX: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }, opacity: { delay: 0.5, duration: 0.3 } }
        }
      />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduce ? { duration: 0 } : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
