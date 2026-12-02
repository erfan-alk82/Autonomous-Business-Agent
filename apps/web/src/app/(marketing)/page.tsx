import { Architecture } from "@/components/marketing/architecture";
import { Hero } from "@/components/marketing/hero";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { OpenSource } from "@/components/marketing/open-source";
import { Roadmap } from "@/components/marketing/roadmap";
import { Safety } from "@/components/marketing/safety";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Safety />
      <Architecture />
      <Roadmap />
      <OpenSource />
    </>
  );
}
