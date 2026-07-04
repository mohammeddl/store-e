"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap, SplitText } from "@/lib/gsap";

const values = [
  { title: "Hand-made", note: "Thrown, sculpted and finished by artisans in Safi & Fès." },
  { title: "Small batches", note: "Limited runs — when a piece is gone, it rests a season." },
  { title: "Natural materials", note: "Clay, travertine, linen, soy wax. Nothing that shines too loud." },
];

export default function Manifesto() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      // Masked line-by-line reveal of the statement.
      document.fonts.ready.then(
        contextSafe!(() => {
          const statement = ref.current!.querySelector<HTMLElement>(".manifesto-statement");
          if (!statement) return;
          gsap.set(statement, { autoAlpha: 1 });
          const split = SplitText.create(statement, { type: "lines", mask: "lines" });
          gsap.from(split.lines, {
            yPercent: 115,
            duration: 1.1,
            stagger: 0.09,
            ease: "power4.out",
            scrollTrigger: { trigger: statement, start: "top 78%", once: true },
          });
        })
      );

      // Image: curtain reveal + inner parallax.
      gsap.from(".manifesto-frame", {
        clipPath: "inset(100% 0 0 0)",
        duration: 1.4,
        ease: "power4.inOut",
        scrollTrigger: { trigger: ".manifesto-frame", start: "top 85%", once: true },
      });
      gsap.fromTo(
        ".manifesto-parallax",
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: ".manifesto-frame",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.from(".manifesto-value", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".manifesto-values", start: "top 85%", once: true },
      });
    },
    { scope: ref }
  );

  return (
    <section id="about" ref={ref} className="bg-linen px-5 py-24 md:px-10 md:py-36">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-8">
        {/* Statement */}
        <div className="lg:col-span-7">
          <p className="font-mono text-lg font-bold tracking-tight uppercase text-flame md:text-xl">
            04. Manifesto
          </p>
          <h2 className="manifesto-statement invisible mt-8 max-w-2xl font-display text-4xl leading-[1.15] tracking-tight sm:text-5xl md:text-6xl">
            We believe a home should lower your <span className="italic text-clay">heart rate</span>.
            Every object we make exists to soften the noise of everyday life.
          </h2>
          <div className="manifesto-values mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="manifesto-value border-t border-ink/15 pt-5">
                <h3 className="font-display text-xl italic">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">{value.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="lg:col-span-4 lg:col-start-9">
          <div className="manifesto-frame relative aspect-[3/4] overflow-hidden bg-sand">
            <div className="manifesto-parallax absolute -inset-y-[9%] inset-x-0">
              <Image
                src="/images/about.png"
                alt="Artisan hands shaping clay on a pottery wheel"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          </div>
          <p className="mt-4 text-[11px] tracking-[0.25em] uppercase text-stone">
            L’atelier — hand-thrown in Safi
          </p>
        </div>
      </div>
    </section>
  );
}
