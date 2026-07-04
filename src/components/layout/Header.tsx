"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { navLinks, site } from "@/data/site";
import { useCart } from "@/components/providers/CartProvider";
import Magnetic from "@/components/ui/Magnetic";

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const hiddenRef = useRef(false);
  const openRef = useRef(false);

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count, openBag } = useCart();

  useGSAP(
    () => {
      const header = headerRef.current!;

      // Enter from above once the preloader curtain lifts.
      gsap.from(header, { yPercent: -110, duration: 0.9, ease: "power3.out", delay: 1.75 });

      // Hide on scroll down, reveal on scroll up.
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const y = self.scroll();
          setScrolled(y > 40);

          const shouldHide = y > 160 && self.direction === 1 && !openRef.current;
          if (shouldHide !== hiddenRef.current) {
            hiddenRef.current = shouldHide;
            gsap.to(header, {
              yPercent: shouldHide ? -100 : 0,
              duration: 0.5,
              ease: "power3.out",
              overwrite: "auto",
            });
          }
        },
      });

      // Mobile menu timeline (played / reversed on toggle).
      gsap.set(menuRef.current, { yPercent: -100 });
      menuTl.current = gsap
        .timeline({ paused: true })
        .to(menuRef.current, { yPercent: 0, duration: 0.7, ease: "power4.inOut" })
        .from(
          gsap.utils.toArray<HTMLElement>(".menu-link", menuRef.current!),
          { yPercent: 130, duration: 0.6, stagger: 0.07, ease: "power3.out" },
          "-=0.25"
        )
        .from(".menu-foot", { opacity: 0, y: 14, duration: 0.4 }, "-=0.3");
    },
    { scope: headerRef }
  );

  useEffect(() => {
    openRef.current = open;
    if (open) {
      menuTl.current?.timeScale(1).play();
    } else {
      menuTl.current?.timeScale(1.4).reverse();
    }
    document.documentElement.classList.toggle("overflow-hidden", open);
    return () => document.documentElement.classList.remove("overflow-hidden");
  }, [open]);

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "flex items-center justify-between px-5 py-4 transition-[background-color,box-shadow,padding] duration-500 md:px-10",
          scrolled && !open && "bg-cream/85 shadow-[0_1px_0_rgba(32,28,22,0.06)] backdrop-blur-md"
        )}
      >
        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="link-underline font-mono text-xs font-bold uppercase"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Burger (mobile) */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={cn(
              "h-px w-6 bg-ink transition-transform duration-300",
              open && "translate-y-[3.5px] rotate-45"
            )}
          />
          <span
            className={cn(
              "h-px w-6 bg-ink transition-transform duration-300",
              open && "-translate-y-[3.5px] -rotate-45"
            )}
          />
        </button>

        {/* Logo */}
        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 font-heading text-xl tracking-wide uppercase md:text-2xl"
        >
          {site.name}
        </Link>

        {/* Search + Bag */}
        <div className="flex items-center gap-6">
          <button className="link-underline hidden font-mono text-xs font-bold uppercase sm:inline">
            Search
          </button>
          <Magnetic strength={0.3}>
            <button
              onClick={openBag}
              className="group/bag relative overflow-hidden font-mono text-xs font-bold uppercase"
            >
              {/* rolling label: duplicate slides up on hover */}
              <span className="block transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/bag:-translate-y-full">
                Bag.{count}
              </span>
              <span className="absolute inset-x-0 top-full block text-flame transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/bag:-translate-y-full">
                Bag.{count}
              </span>
            </button>
          </Magnetic>
        </div>
      </div>

      {/* Mobile menu overlay */}
      <div
        ref={menuRef}
        className={cn(
          "fixed inset-0 -z-10 flex h-svh flex-col justify-between bg-linen px-6 pt-28 pb-8",
          !open && "pointer-events-none"
        )}
      >
        <nav className="flex flex-col gap-2">
          {navLinks.map((link, i) => (
            <div key={link.href} className="overflow-hidden">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="menu-link flex items-baseline gap-4 font-heading text-5xl tracking-tight uppercase"
              >
                <span className="font-mono text-xs text-flame">0{i + 1}</span>
                {link.label}
              </Link>
            </div>
          ))}
        </nav>
        <div className="menu-foot flex items-end justify-between text-[11px] tracking-[0.25em] uppercase text-stone">
          <span>
            {site.city} — {site.year}
          </span>
          <span>Instagram ↗</span>
        </div>
      </div>
    </header>
  );
}
