"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { useCart } from "@/components/providers/CartProvider";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/utils";

/**
 * Right-side bag drawer (serotoninn style): dark overlay + cream panel
 * sliding in from the right, red YOUR BAG title, mono [ n - ITEMS ],
 * brush-blob X button, brush-stroke CTA buttons.
 */
export default function BagDrawer() {
  const { items, count, total, isOpen, updateQty, remove, closeBag } = useCart();

  const rootRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      gsap.set(rootRef.current, { display: "none" });
      tlRef.current = gsap
        .timeline({ paused: true })
        .set(rootRef.current, { display: "block" })
        .fromTo(".bag-overlay", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.45, ease: "power2.out" })
        .fromTo(
          ".bag-panel",
          { xPercent: 100 },
          { xPercent: 0, duration: 0.7, ease: "power4.out" },
          "<0.05"
        )
        .from(
          ".bag-head > *",
          { y: 24, opacity: 0, duration: 0.45, stagger: 0.07, ease: "power3.out" },
          "-=0.35"
        )
        .from(".bag-body", { y: 30, opacity: 0, duration: 0.5, ease: "power3.out" }, "-=0.3");
    },
    { scope: rootRef }
  );

  useEffect(() => {
    if (isOpen) {
      tlRef.current?.timeScale(1).play();
    } else {
      tlRef.current?.timeScale(1.6).reverse();
    }
    document.documentElement.classList.toggle("overflow-hidden", isOpen);
    return () => document.documentElement.classList.remove("overflow-hidden");
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBag();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeBag]);

  const rows = items
    .map((item) => ({ item, product: products.find((p) => p.id === item.id) }))
    .filter((row) => row.product);

  return (
    <div ref={rootRef} className="fixed inset-0 z-80">
      {/* Dark overlay */}
      <button
        aria-label="Close bag"
        onClick={closeBag}
        className="bag-overlay absolute inset-0 h-full w-full bg-ink/60"
      />

      {/* Panel */}
      <aside className="bag-panel absolute top-0 right-0 flex h-full w-full flex-col bg-cream sm:w-[560px] lg:w-[46vw]">
        {/* Head */}
        <div className="bag-head flex items-center justify-between px-6 py-6 md:px-10">
          <h2 className="font-heading text-3xl tracking-tight uppercase text-flame md:text-4xl">
            Your bag
          </h2>
          <p className="font-mono text-xs font-bold uppercase md:text-sm">[ {count} - Items ]</p>
          <button
            onClick={closeBag}
            aria-label="Close bag"
            className="group relative flex h-12 w-12 items-center justify-center"
          >
            <span
              className="absolute inset-0 scale-50 bg-contain bg-center bg-no-repeat opacity-0 transition-all duration-300 ease-out group-hover:scale-110 group-hover:opacity-100"
              style={{ backgroundImage: "url(/images/brush-blob.png)" }}
            />
            <span className="relative z-10 text-xl transition-all duration-300 group-hover:rotate-90 group-hover:text-cream">
              ✕
            </span>
          </button>
        </div>

        {/* Body */}
        <div className="bag-body flex min-h-0 flex-1 flex-col">
          {rows.length === 0 ? (
            /* Empty state — like the reference screen */
            <div className="flex flex-1 flex-col items-center justify-center gap-10 px-6">
              <p className="font-mono text-sm font-bold tracking-wide uppercase">
                Your cart is empty.
              </p>
              <button
                onClick={closeBag}
                className="bg-center bg-no-repeat px-14 py-7 font-mono text-sm font-bold uppercase text-cream transition-transform duration-300 hover:scale-105 [background-size:100%_100%]"
                style={{ backgroundImage: "url(/images/brush-badge.png)" }}
              >
                [ Continue shopping ]
              </button>
            </div>
          ) : (
            <>
              {/* Items */}
              <div className="min-h-0 flex-1 overflow-y-auto px-6 md:px-10">
                {rows.map(({ item, product }) => (
                  <div
                    key={item.id}
                    className="flex gap-4 border-t border-ink/10 py-5 first:border-t-0"
                  >
                    <Link
                      href={`/products/${product!.id}`}
                      onClick={closeBag}
                      className="relative aspect-[3/4] w-20 shrink-0 overflow-hidden bg-sand"
                    >
                      <Image
                        src={product!.image}
                        alt={product!.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col justify-between py-1 font-mono">
                      <div>
                        <p className="truncate text-[13px] font-bold uppercase">{product!.name}</p>
                        <p className="mt-1 text-[11px] uppercase text-stone">
                          ({product!.sizeLabel})
                        </p>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <button
                          onClick={() => updateQty(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 items-center justify-center border border-ink/20 transition-colors hover:bg-ink hover:text-cream"
                        >
                          −
                        </button>
                        <span className="w-4 text-center font-bold">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.id, 1)}
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 items-center justify-center border border-ink/20 transition-colors hover:bg-ink hover:text-cream"
                        >
                          +
                        </button>
                        <button
                          onClick={() => remove(item.id)}
                          className="ml-2 text-[10px] uppercase text-stone transition-colors hover:text-flame"
                        >
                          [ Remove ]
                        </button>
                      </div>
                    </div>
                    <p className="py-1 font-mono text-[13px] font-bold whitespace-nowrap">
                      {formatPrice(product!.price * item.qty)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="border-t border-ink/10 px-6 py-6 md:px-10">
                <div className="flex items-baseline justify-between font-mono">
                  <span className="text-xs font-bold uppercase">Subtotal</span>
                  <span className="text-lg font-bold">{formatPrice(total)}</span>
                </div>
                <p className="mt-1 font-mono text-[10px] uppercase text-stone">
                  Shipping calculated at checkout — free from 800 MAD
                </p>
                <button
                  className="mt-5 w-full bg-center bg-no-repeat py-6 font-mono text-sm font-bold uppercase text-cream transition-transform duration-300 hover:scale-[1.02] [background-size:100%_100%]"
                  style={{ backgroundImage: "url(/images/brush-badge.png)" }}
                >
                  [ Checkout ]
                </button>
              </div>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
