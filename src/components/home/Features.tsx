import { motion } from "framer-motion";
import { Crosshair, TrendingUp, Users, Award, type LucideIcon } from "lucide-react";
import { features } from "../../lib/constants";
import { Section, SectionHeading } from "../ui/Section";
import Card from "../ui/Card";
import { fadeUp, staggerContainer, viewport } from "../../lib/motion";

const icons: Record<string, LucideIcon> = { Crosshair, TrendingUp, Users, Award };

export default function Features() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Why SB Tradex"
        title={
          <>
            Why 2,500+ Traders <span className="gold-text-gradient">Trust Us</span>
          </>
        }
        subtitle="We don't sell dreams. We build disciplined, profitable traders — one verified call at a time."
      />
      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="whileInView"
        viewport={viewport}
        className="mt-14 grid gap-5 sm:grid-cols-2"
      >
        {features.map((f) => {
          const Icon = icons[f.icon];
          return (
            <motion.div key={f.title} variants={fadeUp}>
              <Card className="h-full">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-gold)] bg-[rgba(201,168,76,0.08)] text-gold">
                  <Icon size={22} />
                </div>
                <h3 className="font-display mb-2 text-lg font-semibold text-text-primary">
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary">{f.desc}</p>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
