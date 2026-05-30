import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Button from "../ui/Button";
import Particles from "../ui/Particles";
import { fadeUp, viewport } from "../../lib/motion";

export default function CTABanner() {
  const navigate = useNavigate();
  return (
    <section className="px-5 py-16 sm:px-8">
      <motion.div
        variants={fadeUp}
        initial="initial"
        whileInView="whileInView"
        viewport={viewport}
        className="relative mx-auto max-w-[1280px] overflow-hidden rounded-3xl border border-[var(--border-gold)] px-6 py-16 text-center sm:py-20"
        style={{
          background:
            "linear-gradient(135deg, rgba(201,168,76,0.14) 0%, rgba(160,125,46,0.06) 50%, rgba(9,9,11,0.4) 100%)",
        }}
      >
        <Particles count={16} />
        <div className="bg-grain pointer-events-none absolute inset-0 opacity-10" />
        <h2
          className="font-display relative mx-auto max-w-2xl font-bold tracking-tight text-text-primary"
          style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", lineHeight: 1.1 }}
        >
          Ready to Trade Like a <span className="gold-text-gradient">Pro?</span>
        </h2>
        <p className="relative mx-auto mt-4 max-w-md text-base text-text-secondary">
          Join SB Tradex today and get your first week free.
        </p>
        <div className="relative mt-8 flex justify-center">
          <Button variant="primary" className="px-9 py-4 text-base" onClick={() => navigate("/register")}>
            Start Free Trial <ArrowRight size={18} />
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
