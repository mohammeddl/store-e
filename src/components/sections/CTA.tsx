"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import Button from "@/components/ui/Button";
import Magnetic from "@/components/ui/Magnetic";

/** Full-bleed parallax banner with a magnetic call-to-action. */
export default function CTA() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".cta-parallax",
        { yPercent: -12 },
        {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.from(".cta-content > *", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 65%", once: true },
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="relative h-[72vh] overflow-hidden md:h-[85vh]">
      <div className="cta-parallax absolute -inset-y-[14%] inset-x-0">
        <Image
          src="/images/cta.png"
          alt="Curated shelf of decoration objects in warm afternoon light"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-ink/45" />

      <div className="cta-content relative flex h-full flex-col items-center justify-center px-5 text-center text-cream">
        <p className="font-mono text-sm font-bold uppercase text-cream/80">[ La Maison ]</p>
        <h2 className="mt-5 max-w-4xl font-heading text-5xl leading-none tracking-tight uppercase md:text-8xl">
          Rooms that <span className="text-flame">breathe</span>
        </h2>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-cream/80 md:text-base">
          Visit the showroom in Casablanca, or bring the calm home — delivery across Morocco in
          2–4 days.
        </p>
        <Magnetic className="mt-10">
          <Button href="#shop" variant="light">
            Shop the collection
          </Button>
        </Magnetic>
      </div>
    </section>
  );
}
