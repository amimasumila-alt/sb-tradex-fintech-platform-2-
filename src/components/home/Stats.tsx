import { motion } from "framer-motion";
import { stats } from "../../lib/constants";
import Counter from "../ui/Counter";
import { fadeUp, staggerContainer, viewport } from "../../lib/motion";

export default function Stats() {
  return (
    <section className="relative overflow-hidden border-y border-[var(--border-subtle)] px-5 py-20 sm:px-8 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.07),transparent_70%)]" />
      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="whileInView"
        viewport={viewport}
        className="relative mx-auto grid max-w-[1280px] grid-cols-2 gap-10 md:grid-cols-4"
      >
        {stats.map((s) => (
          <motion.div key={s.label} variants={fadeUp} className="text-center">
            <div
              className="gold-text-gradient font-display font-bold"
              style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)", lineHeight: 1 }}
            >
              <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
            </div>
            <div className="mt-3 text-sm tracking-wide text-text-secondary">{s.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
