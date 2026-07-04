"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import ProductCard from "@/components/product/ProductCard";
import { products } from "@/data/products";
import { site } from "@/data/site";

/**
 * Serotoninn-style product row: red mono label + [ SEE ALL ] in a left rail,
 * free-drag Embla slider, lips [CLICK] cursor on cards, progress bar.
 */
export default function BestSellers() {
  const sectionRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", dragFree: true });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onScroll = () => {
      const progress = Math.max(0, Math.min(1, emblaApi.scrollProgress()));
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    };
    emblaApi.on("scroll", onScroll);
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    onScroll();
    onSelect();
    return () => {
      emblaApi.off("scroll", onScroll);
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  useGSAP(
    () => {
      gsap.from(".product-card", {
        y: 56,
        opacity: 0,
        duration: 1,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 72%", once: true },
      });
      gsap.from(".bestsellers-rail > *", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 78%", once: true },
      });
    },
    { scope: sectionRef }
  );

  const arrowClass = (enabled: boolean) =>
    cn(
      "flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 font-mono transition-all duration-300",
      enabled ? "hover:border-ink hover:bg-ink hover:text-cream" : "opacity-30"
    );

  return (
    <section id="shop" ref={sectionRef} className="px-5 py-24 md:px-10 md:py-36">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left rail — like the reference: red label, [ SEE ALL ], mono city tags */}
        <div className="bestsellers-rail flex flex-wrap items-baseline gap-x-8 gap-y-6 lg:col-span-3 lg:flex-col lg:items-start lg:justify-between lg:gap-0">
          <div>
            <h2 className="font-mono text-lg font-bold tracking-tight uppercase text-flame md:text-xl">
              03. Best sellers
            </h2>
            <a
              href="#collections"
              className="mt-3 inline-block font-mono text-xs font-bold uppercase transition-colors duration-300 hover:text-flame"
            >
              [ See all ]
            </a>
          </div>

          <p className="hidden font-mono text-xs uppercase lg:block">
            ({site.city.slice(0, 4).toUpperCase()})
          </p>
          <p className="hidden font-mono text-xs uppercase lg:block">
            ({site.city.toUpperCase()})
          </p>

          <div className="ml-auto flex items-center gap-3 lg:ml-0">
            <button
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canPrev}
              aria-label="Previous products"
              className={arrowClass(canPrev)}
            >
              ←
            </button>
            <button
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canNext}
              aria-label="Next products"
              className={arrowClass(canNext)}
            >
              →
            </button>
          </div>
        </div>

        {/* Slider */}
        <div className="lg:col-span-9">
          <div ref={emblaRef} data-cursor="Drag" className="overflow-hidden">
            <div className="flex touch-pan-y">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="min-w-0 shrink-0 grow-0 basis-[78%] pr-5 sm:basis-[46%] md:pr-8 lg:basis-[38%] xl:basis-[31%]"
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-10">
            <div className="h-px w-full bg-ink/10">
              <div
                ref={barRef}
                className="h-px w-full origin-left scale-x-0 bg-flame will-change-transform"
              />
            </div>
            <p className="mt-4 font-mono text-[11px] uppercase text-stone">
              [ Drag to explore — {products.length} pieces ]
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
