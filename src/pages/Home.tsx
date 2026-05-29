import { Hero } from "../components/home/Hero";
import { Problem } from "../components/home/Problem";
import { Solution } from "../components/home/Solution";
import { ProductPreview } from "../components/home/ProductPreview";
import { Features } from "../components/home/Features";
import { HowItWorks } from "../components/home/HowItWorks";
import { UseCases } from "../components/home/UseCases";
import { Trust } from "../components/home/Trust";
import { FAQ } from "../components/home/FAQ";
import { FinalCTA } from "../components/home/FinalCTA";

export function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Solution />
      <ProductPreview />
      <Features />
      <HowItWorks />
      <UseCases />
      <Trust />
      <FAQ />
      <FinalCTA />
    </>
  );
}
