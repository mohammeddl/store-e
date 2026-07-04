"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { galleryPanels } from "@/data/products";
import { site } from "@/data/site";

/**
 * Pinned horizontal gallery on desktop (vertical scroll drives sideways motion).
 * Falls back to a native swipeable horizontal scroller on smaller screens.
 */
export default function HorizontalGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const track = trackRef.current!;
        const distance = () => track.scrollWidth - window.innerWidth;

        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="overflow-hidden bg-linen">
      <div className="flex h-auto items-center py-16 lg:h-svh lg:py-0">
        <div
          ref={trackRef}
          className="no-scrollbar flex w-full snap-x snap-mandatory gap-6 overflow-x-auto px-5 lg:w-max lg:snap-none lg:gap-[4vw] lg:overflow-visible lg:px-[7vw]"
        >
          {/* Intro panel */}
          <div className="flex w-72 shrink-0 snap-start flex-col justify-center lg:w-[26vw]">
            <p className="font-mono text-lg font-bold tracking-tight uppercase text-flame md:text-xl">
              02. La Galerie
            </p>
            <h2 className="mt-4 font-heading text-4xl leading-tight tracking-tight uppercase lg:text-[3.2vw]">
              Inside the <span className="text-flame">atelier</span>
            </h2>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-stone">
              Every {site.name} piece begins as raw clay, stone or wax — shaped by hand, one at a
              time. Scroll through a few moments from our workshop.
            </p>
          </div>

          {/* Image panels */}
          {galleryPanels.map((panel, i) => (
            <figure
              key={panel.index}
              className={
                "group relative w-[78vw] shrink-0 snap-center sm:w-[55vw] lg:snap-align-none " +
                (i % 2 === 0 ? "lg:w-[34vw]" : "lg:w-[26vw] lg:self-center")
              }
            >
              <div
                className={
                  "relative overflow-hidden bg-sand " +
                  (i % 2 === 0 ? "aspect-[4/5] lg:h-[72vh]" : "aspect-square lg:h-[48vh]")
                }
              >
                <Image
                  src={panel.image}
                  alt={panel.caption}
                  fill
                  sizes="(max-width: 1024px) 78vw, 34vw"
                  className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between text-ink">
                <span className="font-display text-xl italic">{panel.caption}</span>
                <span className="text-[11px] tracking-[0.25em] text-stone">
                  {panel.index} / 0{galleryPanels.length}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
