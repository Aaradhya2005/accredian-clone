import Hero from "@/components/Hero";
import LogoStrip from "@/components/LogoStrip";
import ProgramCards from "@/components/ProgramCards";
import Benefits from "@/components/Benefits";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <LogoStrip />
      <ProgramCards />
      <Benefits />
      <Stats />
      <Testimonials />
      <CTA />
    </>
  );
}
