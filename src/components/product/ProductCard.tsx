"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/components/providers/CartProvider";
import { type Product } from "@/data/products";

/**
 * Serotoninn-style card: brush-stroke badge, [ VIEW ] sun cursor,
 * price → size swap on hover, optional hover video, working quick-add.
 * Links to the product detail page.
 */
export default function ProductCard({ product }: { product: Product }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { add } = useCart();

  const onEnter = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  };

  const onLeave = () => {
    videoRef.current?.pause();
  };

  const onQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    add(product.id);
  };

  return (
    <Link
      href={`/products/${product.id}`}
      data-cursor-img="/images/cursor-view.png"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="product-card group relative block pt-4"
    >
      {/* Brush-stroke badge, half overlapping the image top like the reference */}
      {product.tag && (
        <span
          className="absolute top-0 left-1/2 z-10 -translate-x-1/2 -rotate-2 bg-contain bg-center bg-no-repeat px-7 py-2.5 font-mono text-[10px] font-bold tracking-tight whitespace-nowrap text-cream uppercase"
          style={{ backgroundImage: "url(/images/brush-badge.png)" }}
        >
          {product.tag}
        </span>
      )}

      <div className="relative aspect-[3/4] overflow-hidden bg-[#f7f4ef]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 30vw"
          className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        {/* Hover video (only some products) */}
        {product.video && (
          <video
            ref={videoRef}
            src={product.video}
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
        {/* Quick-add bar slides up on hover */}
        <span
          role="button"
          tabIndex={0}
          onClick={onQuickAdd}
          onKeyDown={(e) => {
            if (e.key === "Enter") onQuickAdd(e as unknown as React.MouseEvent);
          }}
          className="absolute inset-x-0 bottom-0 z-10 flex translate-y-full items-center justify-center gap-2 bg-ink/90 py-3.5 font-mono text-[11px] font-bold uppercase text-cream backdrop-blur-sm transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 hover:bg-flame"
        >
          [ Quick add + ]
        </span>
      </div>

      {/* Info row: name + price ⇄ size label on hover */}
      <div className="mt-4 font-mono">
        <h3 className="text-[13px] font-bold tracking-tight uppercase">{product.name}</h3>
        <div className="relative mt-1 h-[1.5em] overflow-hidden text-[13px]">
          <span className="absolute inset-x-0 top-0 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
            {formatPrice(product.price).replace(" MAD", ",00_MAD")}
          </span>
          <span className="absolute inset-x-0 top-full font-bold uppercase transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
            ({product.sizeLabel})
          </span>
        </div>
      </div>
    </Link>
  );
}
