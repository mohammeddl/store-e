"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { cn, formatPrice } from "@/lib/utils";
import { useCart } from "@/components/providers/CartProvider";
import ProductCard from "@/components/product/ProductCard";
import { products, type Product } from "@/data/products";

/** Serotoninn-style product page: image column left, sticky info right. */
export default function ProductDetail({ product }: { product: Product }) {
  const ref = useRef<HTMLDivElement>(null);
  const { add } = useCart();
  const [openSection, setOpenSection] = useState<number | null>(0);

  const sections = [
    { title: "Details", lines: product.details },
    {
      title: "Care",
      lines: ["Dust with a dry soft cloth", "Keep away from direct heat", "Loved objects age beautifully"],
    },
    {
      title: "Shipping & returns",
      lines: ["Delivery across Morocco in 2–4 days", "Free shipping from 800 MAD", "14-day returns, no questions"],
    },
  ];

  const related = [
    ...products.filter((p) => p.id !== product.id && p.category === product.category),
    ...products.filter((p) => p.id !== product.id && p.category !== product.category),
  ].slice(0, 4);

  useGSAP(
    () => {
      gsap.from(".pdp-info > *", {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.06,
        ease: "power3.out",
        delay: 0.2,
      });
      gsap.utils.toArray<HTMLElement>(".pdp-media", ref.current!).forEach((media, i) => {
        gsap.from(media, {
          clipPath: "inset(0 0 100% 0)",
          duration: 1.2,
          ease: "power4.inOut",
          delay: i === 0 ? 0.15 : 0,
          scrollTrigger: { trigger: media, start: "top 85%", once: true },
        });
      });
      gsap.from(".pdp-related-head", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".pdp-related", start: "top 80%", once: true },
      });
    },
    { scope: ref }
  );

  const onAdd = () => add(product.id);

  return (
    <div ref={ref} className="px-5 pt-28 pb-24 md:px-10 md:pt-32">
      {/* Breadcrumb */}
      <p className="pdp-crumb mb-8 font-mono text-[11px] uppercase text-stone">
        <Link href="/" className="transition-colors hover:text-flame">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/shop" className="transition-colors hover:text-flame">
          Shop
        </Link>{" "}
        / <span className="text-ink">{product.name}</span>
      </p>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Gallery */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          <div className="pdp-media relative aspect-[3/4] overflow-hidden bg-sand">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
            {product.tag && (
              <span
                className="absolute top-5 left-5 bg-contain bg-center bg-no-repeat px-7 py-2.5 font-mono text-[10px] font-bold whitespace-nowrap text-cream uppercase"
                style={{ backgroundImage: "url(/images/brush-badge.png)" }}
              >
                {product.tag}
              </span>
            )}
          </div>

          {product.video && (
            <div className="pdp-media relative aspect-[3/4] overflow-hidden bg-sand">
              <video
                src={product.video}
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          )}

          {product.detailImage && (
            <div className="pdp-media relative aspect-[3/4] overflow-hidden bg-sand">
              <Image
                src={product.detailImage}
                alt={`${product.name} — styled in an interior`}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="lg:col-span-5">
          <div className="pdp-info lg:sticky lg:top-28">
            <p className="font-mono text-xs font-bold uppercase text-flame">
              [ {product.category} ]
            </p>
            <h1 className="mt-3 font-heading text-4xl leading-[0.95] tracking-tight uppercase md:text-6xl">
              {product.name}
            </h1>
            <p className="mt-4 font-mono text-xl font-bold">
              {formatPrice(product.price).replace(" MAD", ",00_MAD")}
            </p>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-stone md:text-[15px]">
              {product.description}
            </p>

            <div className="mt-8 flex items-baseline justify-between border-t border-ink/10 pt-5 font-mono text-xs uppercase">
              <span className="text-stone">Size</span>
              <span className="font-bold">({product.sizeLabel})</span>
            </div>

            {/* Add to bag — brush button */}
            <button
              onClick={onAdd}
              className="mt-6 w-full bg-center bg-no-repeat py-7 font-mono text-sm font-bold uppercase text-cream transition-transform duration-300 hover:scale-[1.03] active:scale-95 [background-size:100%_100%]"
              style={{ backgroundImage: "url(/images/brush-badge.png)" }}
            >
              [ Add to bag ]
            </button>
            <p className="mt-3 text-center font-mono text-[10px] uppercase text-stone">
              Free delivery from 800 MAD — ships in 2–4 days
            </p>

            {/* Accordions */}
            <div className="mt-8">
              {sections.map((section, i) => {
                const open = openSection === i;
                return (
                  <div key={section.title} className="border-t border-ink/10 last:border-b">
                    <button
                      onClick={() => setOpenSection(open ? null : i)}
                      className="flex w-full items-center justify-between py-4 font-mono text-xs font-bold uppercase transition-colors hover:text-flame"
                    >
                      {section.title}
                      <span className={cn("text-base transition-transform duration-300", open && "rotate-45")}>
                        +
                      </span>
                    </button>
                    <div
                      className={cn(
                        "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      )}
                    >
                      <ul className="min-h-0 overflow-hidden">
                        {section.lines.map((line) => (
                          <li key={line} className="pb-2 text-sm text-stone last:pb-5">
                            — {line}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      <div className="pdp-related mt-24 md:mt-32">
        <div className="pdp-related-head mb-10 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-mono text-lg font-bold tracking-tight uppercase text-flame md:text-xl">
            You may also like
          </h2>
          <Link
            href="/shop"
            className="font-mono text-xs font-bold uppercase transition-colors duration-300 hover:text-flame"
          >
            [ Shop all ]
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:gap-x-8 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
