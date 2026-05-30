import { motion } from "framer-motion";
import { Target, Eye, Heart } from "lucide-react";
import PageHero from "../components/layout/PageHero";
import { Section, SectionHeading } from "../components/ui/Section";
import Card from "../components/ui/Card";
import Counter from "../components/ui/Counter";
import Founder from "../components/home/Founder";
import CTABanner from "../components/home/CTABanner";
import { milestones, stats } from "../lib/constants";
import { fadeUp, staggerContainer, viewport } from "../lib/motion";

const team = [
  { name: "Ikbal Malik", role: "Founder & Lead Analyst", initials: "IM" },
  { name: "Rohan Kapoor", role: "Senior Derivatives Analyst", initials: "RK" },
  { name: "Meera Nair", role: "Equity Research Head", initials: "MN" },
  { name: "Aditya Rao", role: "Community & Education Lead", initials: "AR" },
];

const values = [
  { icon: Target, title: "Mission", desc: "To democratise professional-grade market intelligence and turn disciplined beginners into consistently profitable traders." },
  { icon: Eye, title: "Vision", desc: "To build South Asia's most respected and transparent trading community — where results speak louder than hype." },
  { icon: Heart, title: "Values", desc: "Discipline, transparency, and relentless education. We win together, we learn together, we grow together." },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={<>The IKTAJ Group <span className="gold-text-gradient">Story</span></>}
        subtitle="What began as a small circle of dedicated traders has become one of India's most trusted premium trading communities."
      />

      {/* Timeline */}
      <Section>
        <SectionHeading eyebrow="Our Journey" title={<>Milestones That <span className="gold-text-gradient">Matter</span></>} />
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={viewport}
          className="relative mx-auto mt-14 max-w-3xl"
        >
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-gold via-[var(--border-gold)] to-transparent sm:left-1/2" />
          {milestones.map((m, i) => (
            <motion.div
              key={m.year}
              variants={fadeUp}
              className={`relative mb-10 pl-12 sm:w-1/2 sm:pl-0 ${i % 2 === 0 ? "sm:pr-12 sm:text-right" : "sm:ml-auto sm:pl-12"}`}
            >
              <span className={`absolute left-[9px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-gold bg-bg-primary sm:left-auto ${i % 2 === 0 ? "sm:-right-[7px]" : "sm:-left-[7px]"}`} />
              <span className="font-display text-sm font-bold text-gold">{m.year}</span>
              <h3 className="font-display mt-1 text-lg font-semibold text-text-primary">{m.title}</h3>
              <p className="mt-1 text-sm text-text-secondary">{m.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      <Founder />

      {/* Values */}
      <Section>
        <SectionHeading eyebrow="What Drives Us" title={<>Mission, Vision &amp; <span className="gold-text-gradient">Values</span></>} />
        <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView" viewport={viewport} className="mt-12 grid gap-5 md:grid-cols-3">
          {values.map((v) => (
            <motion.div key={v.title} variants={fadeUp}>
              <Card className="h-full">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-gold)] bg-[rgba(201,168,76,0.08)] text-gold">
                  <v.icon size={22} />
                </div>
                <h3 className="font-display mb-2 text-lg font-semibold text-text-primary">{v.title}</h3>
                <p className="text-sm leading-relaxed text-text-secondary">{v.desc}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Team */}
      <Section>
        <SectionHeading eyebrow="The Team" title={<>Our <span className="gold-text-gradient">Analysts</span></>} />
        <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView" viewport={viewport} className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((t) => (
            <motion.div key={t.name} variants={fadeUp}>
              <Card className="h-full text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[var(--border-gold)] bg-[rgba(201,168,76,0.08)] font-display text-2xl font-bold text-gold">
                  {t.initials}
                </div>
                <h3 className="font-display mt-4 text-base font-semibold text-text-primary">{t.name}</h3>
                <p className="mt-1 text-xs text-text-tertiary">{t.role}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Numbers */}
      <section className="border-y border-[var(--border-subtle)] px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="gold-text-gradient font-display text-4xl font-bold sm:text-5xl">
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <p className="mt-2 text-sm text-text-secondary">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
