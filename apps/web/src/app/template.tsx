"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Re-mounts on every navigation, giving each page a soft entrance.
 * Opacity only — transforms here would break `position: fixed` descendants.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
