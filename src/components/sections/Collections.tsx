"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { collections } from "@/data/collections";

/** Editorial asymmetric grid — images reveal with a clip wipe and drift on scroll. */
export default function Collections() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".collection-card", ref.current!).forEach((card) => {
        const frame = card.querySelector(".collection-frame");
        const img = card.querySelector(".collection-parallax");

        // Curtain reveal when the card enters the viewport.
        gsap.from(frame, {
          clipPath: "inset(0 0 100% 0)",
          duration: 1.3,
          ease: "power4.inOut",
          scrollTrigger: { trigger: card, start: "top 82%", once: true },
        });

        // Gentle inner parallax while scrolling through.
        gsap.fromTo(
          img,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      gsap.from(".collections-heading", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%", once: true },
      });
    },
    { scope: ref }
  );

  return (
    <section id="collections" ref={ref} className="px-5 py-24 md:px-10 md:py-36">
      {/* Heading */}
      <div className="collections-heading mb-14 flex flex-wrap items-end justify-between gap-6 md:mb-20">
        <div>
          <p className="font-mono text-lg font-bold tracking-tight uppercase text-flame md:text-xl">
            01. Collections
          </p>
          <h2 className="mt-4 font-heading text-5xl tracking-tight uppercase md:text-7xl">
            Shop by <span className="text-flame">mood</span>
          </h2>
        </div>
        <a
          href="/shop"
          className="font-mono text-xs font-bold uppercase transition-colors duration-300 hover:text-flame"
        >
          [ Shop all ]
        </a>
      </div>

      {/* Asymmetric grid */}
      <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 md:grid-cols-12 md:gap-y-24">
        {collections.map((collection, i) => (
          <a
            key={collection.slug}
            href="/shop"
            data-cursor="Explore"
            className={cn(
              "collection-card group block",
              i === 0 && "md:col-span-5",
              i === 1 && "md:col-span-6 md:col-start-7 md:mt-32",
              i === 2 && "md:col-span-6 md:mt-[-8rem]",
              i === 3 && "md:col-span-5 md:col-start-8 md:mt-16"
            )}
          >
            <div
              className={cn(
                "collection-frame relative overflow-hidden bg-sand",
                i % 2 === 0 ? "aspect-[3/4]" : "aspect-[4/5]"
              )}
            >
              <div className="collection-parallax absolute -inset-y-[8%] inset-x-0">
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </div>
              <span className="absolute top-4 left-4 rounded-full bg-cream/85 px-3 py-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase backdrop-blur-sm">
                {collection.pieces} pieces
              </span>
            </div>
            <div className="mt-5 flex items-baseline justify-between">
              <h3 className="font-display text-2xl tracking-tight md:text-3xl">
                {collection.title}
              </h3>
              <span className="text-[11px] tracking-[0.2em] uppercase text-stone transition-colors duration-300 group-hover:text-clay">
                Explore →
              </span>
            </div>
            <p className="mt-1 text-sm text-stone">{collection.note}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
