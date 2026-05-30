import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { pageTransition } from "../../lib/motion";

export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.main
      initial={pageTransition.initial}
      animate={pageTransition.animate}
      exit={pageTransition.exit}
      transition={pageTransition.transition}
    >
      {children}
    </motion.main>
  );
}
