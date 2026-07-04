"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import Magnetic from "@/components/ui/Magnetic";
import { footerColumns, site } from "@/data/site";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".footer-word", {
        yPercent: 45,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: { trigger: ".footer-word", start: "top 92%", once: true },
      });
    },
    { scope: ref }
  );

  return (
    <footer id="contact" ref={ref} className="bg-ink text-cream">
      <div className="px-5 pt-20 md:px-10 md:pt-28">
        {/* Newsletter */}
        <div className="flex flex-col gap-8 border-b border-cream/10 pb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md">
            <p className="text-[11px] tracking-[0.3em] uppercase text-cream/50">Newsletter</p>
            <h3 className="mt-4 font-display text-3xl leading-snug md:text-4xl">
              Slow interiors, in your inbox. Once a month.
            </h3>
          </div>
          <form
            className="flex w-full max-w-md items-center gap-3 border-b border-cream/30 pb-3"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              required
              placeholder="Your email address"
              className="w-full bg-transparent text-sm outline-none placeholder:text-cream/40"
            />
            <Magnetic strength={0.3}>
              <button
                type="submit"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream text-ink transition-colors duration-300 hover:bg-clay hover:text-cream"
                aria-label="Subscribe"
              >
                →
              </button>
            </Magnetic>
          </form>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-10 py-14 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <p className="font-display text-2xl italic">{site.name}</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/50">
              {site.description}
            </p>
          </div>
          {footerColumns.map((col) => (
            <div key={col.title}>
              <p className="text-[11px] tracking-[0.3em] uppercase text-cream/50">{col.title}</p>
              <ul className="mt-5 space-y-3">
                {col.links.map((label) => (
                  <li key={label}>
                    <a href="#top" className="link-underline text-sm text-cream/80">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Giant brand word */}
      <div className="overflow-hidden px-2">
        <p className="footer-word text-center font-heading text-[24vw] leading-[0.95] tracking-tight uppercase text-cream/95 select-none md:text-[19vw]">
          {site.name}
        </p>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-cream/10 px-5 py-6 text-[11px] tracking-[0.2em] uppercase text-cream/40 md:flex-row md:px-10">
        <span>
          © {site.year} {site.name} — {site.city}
        </span>
        <span>Handcrafted objects, slow made</span>
      </div>
    </footer>
  );
}
