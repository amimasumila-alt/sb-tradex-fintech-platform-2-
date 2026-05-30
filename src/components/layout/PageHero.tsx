import { motion } from "framer-motion";
import Particles from "../ui/Particles";
import type { ReactNode } from "react";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
}) {
  return (
    <section className="mesh-bg animate-mesh relative overflow-hidden px-5 pt-36 pb-20 text-center sm:px-8">
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.12]" />
      <Particles count={18} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-bg-primary" />
      <div className="relative mx-auto max-w-3xl">
        {eyebrow && (
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 inline-block text-xs font-semibold tracking-[0.3em] text-gold uppercase"
          >
            {eyebrow}
          </motion.span>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display font-bold tracking-tight text-text-primary"
          style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)", lineHeight: 1.08 }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-text-secondary"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
