import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "../ui/Section";
import Button from "../ui/Button";
import Badge from "../ui/Badge";
import CandleChart from "./CandleChart";
import { fadeUp, viewport } from "../../lib/motion";

export default function ChartPreview() {
  const navigate = useNavigate();
  return (
    <Section>
      <SectionHeading
        eyebrow="Live Markets"
        title={
          <>
            Markets Never Sleep. <span className="gold-text-gradient">Neither Do We.</span>
          </>
        }
      />
      <motion.div
        variants={fadeUp}
        initial="initial"
        whileInView="whileInView"
        viewport={viewport}
        className="relative mt-12 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-bg-secondary/60 p-5 backdrop-blur-md sm:p-7"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-display text-lg font-semibold text-text-primary">NIFTY 50</span>
            <Badge tone="green">▲ 1.24%</Badge>
          </div>
          <div className="flex gap-1.5">
            {["1D", "1W", "1M", "1Y"].map((t, i) => (
              <span
                key={t}
                className={
                  i === 2
                    ? "rounded-md bg-[rgba(201,168,76,0.12)] px-2.5 py-1 text-xs font-medium text-gold"
                    : "rounded-md px-2.5 py-1 text-xs text-text-tertiary"
                }
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <CandleChart />

        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-xl border border-[var(--border-gold)] bg-[rgba(201,168,76,0.05)] p-5 sm:flex-row">
          <p className="text-center text-sm text-text-secondary sm:text-left">
            Get access to live charts, analysis &amp; calls — the moment they happen.
          </p>
          <Button variant="primary" className="shrink-0" onClick={() => navigate("/register")}>
            Join SB Tradex <ArrowRight size={16} />
          </Button>
        </div>
      </motion.div>
    </Section>
  );
}
