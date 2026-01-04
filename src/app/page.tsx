import Hero from "@/components/sections/Hero";
import Showcase from "@/components/sections/Showcase";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Mission from "@/components/sections/Mission";
import Technology from "@/components/sections/Technology";
import Pricing from "@/components/sections/Pricing";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between">
      <Hero />
      <Showcase />
      <WhyChooseUs />
      <Mission />
      <Technology />
      <Pricing />
      <CTA />
    </div>
  );
}


