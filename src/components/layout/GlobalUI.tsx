import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp, X } from "lucide-react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-gold-dark via-gold to-gold-light"
    />
  );
}

export function ScrollToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          whileHover={{ scale: 1.1, boxShadow: "0 0 24px rgba(201,168,76,0.4)" }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-[60] flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-gold)] bg-bg-secondary/80 text-gold backdrop-blur-md"
          aria-label="Scroll to top"
        >
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export function DisclaimerBanner() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <motion.div
      initial={{ y: 60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="fixed inset-x-3 bottom-3 z-[55] mx-auto flex max-w-2xl items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-bg-secondary/90 px-4 py-3 backdrop-blur-xl sm:left-1/2 sm:-translate-x-1/2"
    >
      <p className="flex-1 text-xs text-text-secondary">
        Trading involves risk. Past performance ≠ future results.
      </p>
      <button
        onClick={() => setOpen(false)}
        className="text-text-tertiary transition-colors hover:text-text-primary"
        aria-label="Dismiss"
      >
        <X size={16} />
      </button>
    </motion.div>
  );
}
