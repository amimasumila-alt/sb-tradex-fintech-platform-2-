import { motion } from "framer-motion";
import BrandMark from "./BrandMark";

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="mesh-bg fixed inset-0 z-[200] flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="animate-pulse-glow">
          <BrandMark size={88} />
        </div>
      </motion.div>
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="font-display mt-6 text-sm font-light text-text-secondary"
        style={{ letterSpacing: "0.4em" }}
      >
        IKTAJ GROUP
      </motion.span>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 120 }}
        transition={{ delay: 0.4, duration: 1.4, ease: "easeInOut" }}
        className="mt-4 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
      />
    </motion.div>
  );
}
