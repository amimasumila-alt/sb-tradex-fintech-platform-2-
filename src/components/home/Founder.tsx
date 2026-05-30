import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Section } from "../ui/Section";
import Button from "../ui/Button";
import { socials } from "../brand/SocialIcons";
import { fadeUp, viewport } from "../../lib/motion";

export default function Founder() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(60,40,90,0.25),transparent_60%)]" />
      <Section>
        <div className="grid items-center gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <motion.div
            variants={fadeUp}
            initial="initial"
            whileInView="whileInView"
            viewport={viewport}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(201,168,76,0.25),transparent_70%)] blur-xl" />
              <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-[var(--border-gold)] bg-gradient-to-br from-bg-tertiary to-bg-primary sm:h-64 sm:w-64">
                <div className="flex h-[88%] w-[88%] items-center justify-center rounded-full border border-[rgba(201,168,76,0.15)] bg-bg-secondary">
                  <span className="gold-text-gradient font-display text-6xl font-bold">IM</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="initial"
            whileInView="whileInView"
            viewport={viewport}
          >
            <span className="mb-3 inline-block text-xs font-semibold tracking-[0.3em] text-gold uppercase">
              The Founder
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
              Meet the Maestro <br />
              <span className="gold-text-gradient">Behind the Markets</span>
            </h2>
            <div className="mt-5">
              <p className="font-display text-2xl font-bold text-gold">Ikbal Malik</p>
              <p className="text-sm text-text-tertiary">Founder &amp; Lead Analyst — IKTAJ Group</p>
            </div>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary">
              With over 8 years in the financial markets, Ikbal Malik has guided thousands of traders
              from beginners to consistently profitable market participants. His philosophy is simple:
              discipline over impulse, strategy over luck, and community over isolation. SB Tradex
              isn't just a platform — it's a movement.
            </p>

            <div className="mt-6 flex gap-3">
              {socials.map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-visible)] text-text-secondary transition-all hover:border-gold hover:text-gold"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>

            <div className="mt-7">
              <Button variant="secondary">
                Follow Ikbal's Journey <ArrowRight size={16} />
              </Button>
            </div>
          </motion.div>
        </div>
      </Section>
    </section>
  );
}
