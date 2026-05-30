import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Button from "../ui/Button";
import Counter from "../ui/Counter";
import Particles from "../ui/Particles";

const trust = [
  { value: 2500, suffix: "+", label: "Active Traders" },
  { value: 50, prefix: "₹", suffix: "Cr+", label: "Volume Guided" },
  { value: 4.9, label: "★ Rating", isFloat: true },
  { value: 2021, label: "Since", noFormat: true, prefix: "Est. " },
];

export default function Hero() {
  const navigate = useNavigate();
  return (
    <section className="mesh-bg animate-mesh relative flex min-h-screen items-center overflow-hidden px-5 pt-28 pb-16 sm:px-8">
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.15]" />
      <Particles count={28} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg-primary" />

      <div className="relative z-10 mx-auto max-w-[1280px] text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-gold)] bg-[rgba(201,168,76,0.06)] px-4 py-1.5"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-profit" />
          <span className="text-xs tracking-wide text-text-secondary">
            Markets are live — signals updating now
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display mx-auto max-w-4xl font-bold tracking-tight text-text-primary"
          style={{ fontSize: "clamp(2.6rem, 6vw, 5rem)", lineHeight: 1.05 }}
        >
          Trade Smarter.{" "}
          <span className="gold-text-gradient">Grow Faster.</span>{" "}
          Live Richer.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
        >
          SB Tradex by IKTAJ Group — premium trading signals, expert market analysis, and a community
          of winners. Founded by Ikbal Malik.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button variant="primary" className="px-8 py-3.5" onClick={() => navigate("/register")}>
            Start Trading Today <ArrowRight size={16} />
          </Button>
          <Button variant="secondary" className="px-8 py-3.5" onClick={() => navigate("/pricing")}>
            Explore Plans
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--border-subtle)] sm:grid-cols-4"
        >
          {trust.map((t) => (
            <div key={t.label} className="bg-bg-secondary/60 px-4 py-5 backdrop-blur-sm">
              <div className="font-display text-xl font-bold text-gold sm:text-2xl">
                {t.isFloat ? (
                  <span>4.9</span>
                ) : t.noFormat ? (
                  <span>
                    {t.prefix}
                    {t.value}
                  </span>
                ) : (
                  <Counter value={t.value} prefix={t.prefix} suffix={t.suffix} />
                )}
              </div>
              <div className="mt-1 text-xs text-text-tertiary">{t.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
