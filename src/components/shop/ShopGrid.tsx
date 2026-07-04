"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import ProductCard from "@/components/product/ProductCard";
import { categories, products } from "@/data/products";

/** /shop — serotoninn "all products" style: big title, mono filters, full grid. */
export default function ShopGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<string>("All");

  const filtered =
    filter === "All" ? products : products.filter((product) => product.category === filter);

  useGSAP(
    () => {
      gsap.from(".shop-card", {
        y: 44,
        opacity: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: "power3.out",
        delay: 0.1,
      });
    },
    { scope: ref, dependencies: [filter], revertOnUpdate: true }
  );

  useGSAP(
    () => {
      gsap.from(".shop-head > *", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.15,
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="px-5 pt-28 pb-24 md:px-10 md:pt-32">
      {/* Head */}
      <div className="shop-head">
        <p className="font-mono text-[11px] uppercase text-stone">
          <Link href="/" className="transition-colors hover:text-flame">
            Home
          </Link>{" "}
          / <span className="text-ink">Shop</span>
        </p>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <h1 className="font-heading text-6xl leading-[0.9] tracking-tight uppercase md:text-8xl">
            Shop <span className="text-flame">all</span>
          </h1>
          <p className="font-mono text-xs font-bold uppercase">[ {filtered.length} Pieces ]</p>
        </div>

        {/* Category filters */}
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-y border-ink/10 py-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={cn(
                "font-mono text-xs font-bold uppercase transition-colors duration-300",
                filter === category ? "text-flame" : "text-stone hover:text-ink"
              )}
            >
              {filter === category ? `[ ${category} ]` : category}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 md:gap-x-8 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((product) => (
          <div key={product.id} className="shop-card">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
