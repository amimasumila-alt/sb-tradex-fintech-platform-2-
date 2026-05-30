import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Signal,
  GraduationCap,
  Video,
  Briefcase,
  BookOpen,
  Cpu,
  ChevronDown,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import PageHero from "../components/layout/PageHero";
import { Section } from "../components/ui/Section";
import Button from "../components/ui/Button";
import CTABanner from "../components/home/CTABanner";
import { fadeUp, staggerContainer, viewport } from "../lib/motion";

interface Service {
  icon: LucideIcon;
  title: string;
  short: string;
  details: string[];
}

const services: Service[] = [
  {
    icon: Signal,
    title: "Trading Signals",
    short: "Precision calls across Equity, F&O, Commodity & Forex.",
    details: [
      "Intraday & positional equity signals",
      "Index & stock options (F&O) strategies",
      "Commodity calls — Gold, Silver, Crude",
      "Forex pairs with clear entry, target & SL",
    ],
  },
  {
    icon: GraduationCap,
    title: "Mentorship Programs",
    short: "1-on-1 guidance to build your personal edge.",
    details: [
      "Direct mentorship with Ikbal Malik",
      "Personalised trading plan & psychology coaching",
      "Weekly review of your trades",
      "Lifetime access to the mentor network",
    ],
  },
  {
    icon: Video,
    title: "Live Trading Room",
    short: "Watch real analysis unfold in real time.",
    details: [
      "Daily pre-market & live sessions",
      "Real-time chart breakdowns",
      "Q&A with senior analysts",
      "Recorded sessions for replay",
    ],
  },
  {
    icon: Briefcase,
    title: "Portfolio Advisory",
    short: "Structured advice for long-term wealth.",
    details: [
      "Portfolio health check & rebalancing",
      "Risk-adjusted allocation strategy",
      "Quarterly review reports",
      "Goal-based investment planning",
    ],
  },
  {
    icon: BookOpen,
    title: "Trading Courses",
    short: "From absolute beginner to confident trader.",
    details: [
      "Foundations of technical analysis",
      "Price action & chart patterns mastery",
      "Risk management frameworks",
      "Certificate on completion",
    ],
  },
  {
    icon: Cpu,
    title: "Custom Strategy",
    short: "Bespoke, rule-based systems built for you.",
    details: [
      "Strategy design tailored to your capital",
      "Backtested rule sets",
      "Automation guidance",
      "Ongoing optimisation support",
    ],
  },
];

export default function Services() {
  const navigate = useNavigate();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <PageHero
        eyebrow="What We Offer"
        title={<>Our <span className="gold-text-gradient">Services</span></>}
        subtitle="Everything you need to trade with confidence — signals, mentorship, education, and a community that has your back."
      />

      <Section>
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={viewport}
          className="grid gap-5 md:grid-cols-2"
        >
          {services.map((s, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={s.title}
                variants={fadeUp}
                className="group overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-bg-secondary/60 transition-colors hover:border-[var(--border-gold)]"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center gap-4 p-6 text-left"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border-gold)] bg-[rgba(201,168,76,0.08)] text-gold">
                    <s.icon size={22} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-semibold text-text-primary">{s.title}</h3>
                    <p className="mt-0.5 text-sm text-text-secondary">{s.short}</p>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-text-tertiary transition-transform duration-300 ${isOpen ? "rotate-180 text-gold" : ""}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[var(--border-subtle)] px-6 py-5">
                        <ul className="space-y-2.5">
                          {s.details.map((d) => (
                            <li key={d} className="flex items-start gap-2.5 text-sm text-text-secondary">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                              {d}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-5">
                          <Button variant="secondary" onClick={() => navigate("/register")}>
                            Get Started with {s.title} <ArrowRight size={15} />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </Section>

      <CTABanner />
    </>
  );
}
