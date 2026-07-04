"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap, SplitText } from "@/lib/gsap";
import { heroColumns } from "@/data/hero";
import { site } from "@/data/site";

const CYCLE_HOLD = 3.1; // seconds between waves
const COL_STAGGER = 0.16; // wave delay between columns

/**
 * Editorial triptych hero: giant centered brand word, three image columns
 * that cycle bottom → top in a staggered wave, and a black statement
 * line running across the images.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const section = ref.current!;
      const cols = gsap.utils.toArray<HTMLElement>(".hero-col", section);
      const slidesByCol = cols.map((col) =>
        gsap.utils.toArray<HTMLElement>(".hero-slide", col)
      );
      const slideCount = slidesByCol[0]?.length ?? 0;
      let idx = 0;

      slidesByCol.forEach((slides) =>
        gsap.set(slides.filter((_, i) => i !== 0), { yPercent: 105 })
      );

      /* ---------- staggered bottom → top wave ---------- */
      const advanceCol = contextSafe!((slides: HTMLElement[], from: number, to: number) => {
        const cur = slides[from];
        const next = slides[to];
        gsap.set(next, { zIndex: 2 });
        gsap.set(cur, { zIndex: 1 });
        gsap.fromTo(
          next,
          { yPercent: 105, scale: 1.05 },
          { yPercent: 0, scale: 1, duration: 1, ease: "power4.inOut" }
        );
        gsap.to(cur, {
          yPercent: -28,
          duration: 1,
          ease: "power4.inOut",
          onComplete: () => gsap.set(cur, { yPercent: 105, zIndex: 0 }),
        });
      });

      const wave = contextSafe!(() => {
        const from = idx;
        const to = (idx + 1) % slideCount;
        slidesByCol.forEach((slides, i) => {
          gsap.delayedCall(i * COL_STAGGER, () => advanceCol(slides, from, to));
        });
        idx = to;
        if (counterRef.current) {
          counterRef.current.textContent = `0${idx + 1} / 0${slideCount}`;
        }
        gsap.delayedCall(CYCLE_HOLD, wave);
      });
      gsap.delayedCall(4, wave);

      /* ---------- entrance ---------- */
      gsap.fromTo(
        cols,
        { clipPath: "inset(100% 0 0 0)", yPercent: 8 },
        {
          clipPath: "inset(0% 0 0 0)",
          yPercent: 0,
          duration: 1.3,
          stagger: 0.14,
          ease: "power4.inOut",
          delay: 1.15,
        }
      );
      gsap.from(".hero-mono", {
        opacity: 0,
        y: 14,
        duration: 0.8,
        stagger: 0.07,
        ease: "power3.out",
        delay: 2.05,
      });

      document.fonts.ready.then(
        contextSafe!(() => {
          const rise = (selector: string, delay: number, stagger: number) => {
            const el = section.querySelector<HTMLElement>(selector);
            if (!el) return;
            gsap.set(el, { autoAlpha: 1 });
            const split = SplitText.create(el, { type: "chars", mask: "chars" });
            gsap.from(split.chars, {
              yPercent: 110,
              duration: 0.9,
              stagger,
              ease: "power4.out",
              delay,
            });
          };
          rise(".hero-brand", 1.2, 0.045);
          rise(".hero-statement", 1.7, 0.035);
        })
      );

      /* ---------- scroll parallax out ---------- */
      const drift = [-6, -14, -9];
      cols.forEach((col, i) => {
        gsap.to(col, {
          yPercent: drift[i],
          ease: "none",
          scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
        });
      });
      gsap.to(".hero-brand", {
        yPercent: -35,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: ref }
  );

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-svh flex-col overflow-hidden bg-cream px-4 pt-24 pb-8 md:px-10 md:pt-28"
    >
      {/* Giant centered brand word */}
      <h1 className="hero-brand invisible text-center font-heading text-[16vw] leading-[0.9] tracking-tight uppercase select-none lg:text-[11.5vw]">
        {site.name}
      </h1>

      {/* Mono subline */}
      <div className="mt-2 flex items-baseline justify-between font-mono text-[11px] uppercase md:mt-4 md:text-xs">
        <span className="hero-mono">{site.tagline}</span>
        <span className="hero-mono hidden sm:inline">
          ({site.city.toUpperCase()} — EST. {site.year})
        </span>
        <span className="hero-mono">[ 5-HT ]</span>
      </div>

      {/* Triptych */}
      <div className="relative mt-4 md:mt-6">
        <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-6">
          {heroColumns.map((column, colIndex) => (
            <div
              key={colIndex}
              className={
                "hero-col relative h-[34svh] overflow-hidden bg-sand will-change-transform sm:h-[42svh] lg:h-[52svh]" +
                (colIndex === 1 ? " mt-8 md:mt-14" : "")
              }
            >
              {column.map((slide, i) => (
                <div key={slide.image} className="hero-slide absolute inset-0 will-change-transform">
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    priority={i === 0}
                    loading="eager"
                    sizes="(max-width: 768px) 33vw, 31vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Statement across the columns */}
        <p className="hero-statement invisible absolute bottom-4 left-1/2 z-20 w-full -translate-x-1/2 text-center font-heading text-[10vw] leading-[0.95] uppercase select-none md:bottom-8 lg:text-[5.5vw] lg:whitespace-nowrap">
          Where <span className="text-flame">calm</span> meets craft
        </p>
      </div>

      {/* Bottom mono row */}
      <div className="mt-6 flex items-center justify-between font-mono text-[11px] uppercase md:mt-8 md:text-xs">
        <span className="hero-mono hidden sm:inline">[ Est. {site.year} ]</span>
        <a
          href="#shop"
          className="hero-mono font-bold transition-colors duration-300 hover:text-flame"
        >
          [ See collection ]
        </a>
        <span ref={counterRef} className="hero-mono">
          01 / 03
        </span>
      </div>
    </section>
  );
}
