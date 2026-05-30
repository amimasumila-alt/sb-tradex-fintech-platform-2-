import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import { plans } from "../../lib/constants";
import { Section, SectionHeading } from "../ui/Section";
import Button from "../ui/Button";
import Badge from "../ui/Badge";
import { fadeUp, staggerContainer, viewport } from "../../lib/motion";
import { cn } from "../../utils/cn";

export default function Pricing({ showHeading = true }: { showHeading?: boolean }) {
  const navigate = useNavigate();
  return (
    <Section id="pricing">
      {showHeading && (
        <SectionHeading
          eyebrow="Membership"
          title={
            <>
              Choose Your <span className="gold-text-gradient">Edge</span>
            </>
          }
          subtitle="No fluff. No lock-ins. Cancel anytime. Every plan is built to make you a sharper trader."
        />
      )}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="whileInView"
        viewport={viewport}
        className="mt-14 grid items-stretch gap-6 lg:grid-cols-3"
      >
        {plans.map((plan) => (
          <motion.div
            key={plan.name}
            variants={fadeUp}
            className={cn(
              "relative flex flex-col rounded-2xl border p-7 backdrop-blur-md transition-all duration-300",
              plan.highlight
                ? "border-[var(--border-gold)] bg-[rgba(201,168,76,0.05)] gold-glow lg:-mt-4 lg:mb-4 animate-float"
                : "border-[var(--border-subtle)] bg-bg-secondary/60 hover:border-[var(--border-visible)]"
            )}
          >
            {plan.badge && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge tone="gold">{plan.badge}</Badge>
              </div>
            )}
            <h3 className="font-display text-xl font-semibold text-text-primary">{plan.name}</h3>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="font-display text-4xl font-bold text-gold">
                ₹{plan.price.toLocaleString("en-IN")}
              </span>
              <span className="text-sm text-text-tertiary">/mo</span>
            </div>

            <ul className="mt-7 flex-1 space-y-3.5">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <Check size={16} className="mt-0.5 shrink-0 text-gold" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button
                variant={plan.highlight ? "primary" : "ghost"}
                fullWidth
                onClick={() => navigate("/register")}
              >
                {plan.cta}
                {plan.highlight && <ArrowRight size={16} />}
              </Button>
            </div>
          </motion.div>
        ))}
      </motion.div>
      <p className="mt-8 text-center text-sm text-text-tertiary">
        All plans include a 7-day money-back guarantee.
      </p>
    </Section>
  );
}
