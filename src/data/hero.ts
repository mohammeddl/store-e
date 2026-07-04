export type HeroSlide = {
  image: string;
  alt: string;
};

/**
 * Triptych hero: three columns, each cycling through its own stack
 * of images (bottom → top, staggered like a wave).
 */
export const heroColumns: HeroSlide[][] = [
  [
    { image: "/images/hero-1.png", alt: "Model in cream linen holding a sculptural terracotta vase" },
    { image: "/images/collection-ceramics.png", alt: "Group of organic ceramic vases on a stone pedestal" },
    { image: "/images/hero-4.png", alt: "Hands holding twisted sculptural candles" },
  ],
  [
    { image: "/images/hero-3.png", alt: "Tower of stacked organic ceramic vessels" },
    { image: "/images/hero-2.png", alt: "Model seated beside a glowing mushroom lamp" },
    { image: "/images/collection-candles.png", alt: "Sculptural wavy candles on a marble tray" },
  ],
  [
    { image: "/images/hero-5.png", alt: "Wavy mirror reflecting a passing silhouette" },
    { image: "/images/hero-6.png", alt: "Model in a boucle armchair holding a travertine bowl" },
    { image: "/images/collection-lighting.png", alt: "Sculptural lamp glowing in a dim corner" },
  ],
];
