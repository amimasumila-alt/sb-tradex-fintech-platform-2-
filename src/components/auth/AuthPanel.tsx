import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import BrandMark from "../brand/BrandMark";
import Particles from "../ui/Particles";
import { founderQuotes } from "../../lib/constants";
import type { ReactNode } from "react";

export default function AuthPanel({ children }: { children: ReactNode }) {
  const [q, setQ] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setQ((p) => (p + 1) % founderQuotes.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.4fr_1fr]">
      {/* Left brand panel */}
      <div className="mesh-bg animate-mesh relative hidden flex-col items-center justify-center overflow-hidden p-12 lg:flex">
        <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.12]" />
        <Particles count={22} />
        <Link to="/" className="relative z-10 flex flex-col items-center">
          <div className="animate-pulse-glow">
            <BrandMark size={96} />
          </div>
          <span
            className="font-display mt-6 text-sm font-light text-text-secondary"
            style={{ letterSpacing: "0.4em" }}
          >
            IKTAJ GROUP
          </span>
          <div className="mt-3 flex items-center gap-2" style={{ letterSpacing: "0.2em" }}>
            <span className="font-display text-2xl font-bold text-text-primary">SB</span>
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            <span className="font-display text-2xl font-light text-text-primary">TRADEX</span>
          </div>
        </Link>

        <div className="relative z-10 mt-12 h-16 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={q}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6 }}
            >
              <p className="font-display text-xl font-medium text-text-primary">
                "{founderQuotes[q]}"
              </p>
              <p className="mt-2 text-sm text-gold">— Ikbal Malik</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex flex-col items-center justify-center bg-bg-secondary px-6 py-12 sm:px-12">
        <div className="w-full max-w-sm">
          <Link to="/" className="mb-8 flex justify-center lg:hidden">
            <BrandMark size={56} />
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}
