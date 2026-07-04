"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { site } from "@/data/site";

/** Intro overlay: brand letters rise in, then the curtain slides away. */
export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const letters = gsap.utils.toArray<HTMLElement>(".pl-letter", ref.current!);

      gsap
        .timeline({
          defaults: { ease: "power4.out" },
          onComplete: () => {
            gsap.set(ref.current, { display: "none" });
          },
        })
        .from(letters, { yPercent: 120, duration: 0.9, stagger: 0.055 }, 0.15)
        .from(".pl-sub", { opacity: 0, y: 12, duration: 0.6 }, "-=0.5")
        .to(ref.current, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "+=0.35");
    },
    { scope: ref }
  );

  return (
    // Rendered visible in the server HTML so it covers the page from the
    // very first paint — no flash of content before the intro plays.
    <div
      ref={ref}
      className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-ink text-cream"
    >
      <div className="overflow-hidden">
        <div className="flex font-heading text-6xl tracking-wide uppercase sm:text-8xl">
          {site.name.split("").map((letter, i) => (
            <span key={i} className="pl-letter inline-block">
              {letter}
            </span>
          ))}
        </div>
      </div>
      <p className="pl-sub mt-4 font-mono text-[11px] uppercase text-cream/60">
        [ {site.tagline} — {site.city} ]
      </p>
    </div>
  );
}
