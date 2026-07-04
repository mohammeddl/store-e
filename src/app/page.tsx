import Hero from "@/components/sections/Hero";
import Collections from "@/components/sections/Collections";
import HorizontalGallery from "@/components/sections/HorizontalGallery";
import BestSellers from "@/components/sections/BestSellers";
import Manifesto from "@/components/sections/Manifesto";
import CTA from "@/components/sections/CTA";
import Marquee from "@/components/ui/Marquee";
import { marqueeItems } from "@/data/site";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Marquee strip */}
      <div className="border-y border-ink/10 py-4">
        <Marquee>
          {marqueeItems.map((item) => (
            <span
              key={item}
              className="flex items-center gap-6 pr-6 font-mono text-[11px] font-bold uppercase"
            >
              {item}
              <span className="text-flame">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      <Collections />
      <HorizontalGallery />
      <BestSellers />
      <Manifesto />
      <CTA />
    </>
  );
}
