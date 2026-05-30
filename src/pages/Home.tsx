import Hero from "../components/home/Hero";
import Ticker from "../components/home/Ticker";
import Features from "../components/home/Features";
import Stats from "../components/home/Stats";
import ChartPreview from "../components/home/ChartPreview";
import Founder from "../components/home/Founder";
import Testimonials from "../components/home/Testimonials";
import Pricing from "../components/home/Pricing";
import CTABanner from "../components/home/CTABanner";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Features />
      <Stats />
      <ChartPreview />
      <Founder />
      <Testimonials />
      <Pricing />
      <CTABanner />
    </>
  );
}
