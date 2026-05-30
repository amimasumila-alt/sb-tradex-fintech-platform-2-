import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { testimonials } from "../../lib/constants";
import { Section, SectionHeading } from "../ui/Section";

export default function Testimonials() {
  const scroller = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    scroller.current?.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  return (
    <Section>
      <div className="flex flex-col items-center justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          center={false}
          eyebrow="Testimonials"
          title={
            <>
              What Our <span className="gold-text-gradient">Traders Say</span>
            </>
          }
        />
        <div className="flex gap-2">
          {[ChevronLeft, ChevronRight].map((Icon, i) => (
            <button
              key={i}
              onClick={() => scroll(i === 0 ? -1 : 1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-visible)] text-text-secondary transition-all hover:border-gold hover:text-gold"
              aria-label={i === 0 ? "Previous" : "Next"}
            >
              <Icon size={18} />
            </button>
          ))}
        </div>
      </div>

      <div
        ref={scroller}
        className="hide-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
      >
        {testimonials.map((t) => (
          <motion.div
            key={t.name}
            whileHover={{ rotateY: 2, y: -4 }}
            transition={{ duration: 0.3 }}
            style={{ transformPerspective: 800 }}
            className="group relative w-[300px] shrink-0 snap-start overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-bg-secondary/70 p-6 backdrop-blur-md transition-colors hover:border-[var(--border-gold)]"
          >
            <Quote className="absolute right-4 top-4 text-[rgba(201,168,76,0.12)]" size={42} />
            <div className="mb-3 flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} className="fill-gold text-gold" />
              ))}
            </div>
            <p className="relative text-sm leading-relaxed text-text-secondary">"{t.quote}"</p>
            <div className="mt-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-gold)] bg-[rgba(201,168,76,0.08)] text-sm font-semibold text-gold">
                {t.initials}
              </div>
              <div>
                <p className="text-sm font-semibold text-text-primary">{t.name}</p>
                <p className="text-xs text-text-tertiary">{t.since}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
