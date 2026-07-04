export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  /** Second gallery image on the product page (styled interior detail shot). */
  detailImage?: string;
  tag?: string;
  /** Shown when hovering the card (serotoninn-style price → size swap). */
  sizeLabel: string;
  /** Optional hover video (only some products have one). */
  video?: string;
  description: string;
  details: string[];
};

const SHARED_DETAILS = ["Handcrafted in Morocco", "Small-batch production", "Ships in 2–4 days"];

export const products: Product[] = [
  {
    id: "vase-terra",
    name: "Vase Terra",
    category: "Céramique",
    price: 490,
    image: "/images/product-vase.png",
    detailImage: "/images/detail-vase.png",
    tag: "Best seller",
    sizeLabel: "One size",
    description:
      "A hand-thrown terracotta vase with an organic, softly collapsing silhouette. Each piece is shaped on the wheel in Safi and left unglazed so the raw clay can breathe with the room.",
    details: ["Terracotta clay, matte raw finish", "H 32 cm × Ø 18 cm", "Water-tight sealed interior", ...SHARED_DETAILS],
  },
  {
    id: "bougies-torsadees",
    name: "Duo de Bougies Torsadées",
    category: "Bougies",
    price: 260,
    image: "/images/product-candle.png",
    detailImage: "/images/detail-candle.png",
    sizeLabel: "Set of 2",
    description:
      "Two sculptural twisted candles poured from pure soy wax in a warm ivory tone. Beautiful lit or unlit — most of our clients never light them at all.",
    details: ["100% soy wax, cotton wick", "H 24 cm each", "Burn time ± 9 hours each", ...SHARED_DETAILS],
  },
  {
    id: "lampe-globe",
    name: "Lampe Globe",
    category: "Lumière",
    price: 1240,
    image: "/images/product-lamp.png",
    detailImage: "/images/detail-lamp.png",
    tag: "New",
    sizeLabel: "One size",
    description:
      "A ribbed ceramic base carrying a hand-blown opal glass globe. Its warm, dimmable light was made for slow evenings — place it low, let it glow.",
    details: ["Ribbed ceramic base, opal glass globe", "H 38 cm × Ø 26 cm", "E27 bulb included, dimmable", ...SHARED_DETAILS],
  },
  {
    id: "miroir-arche",
    name: "Miroir Arche",
    category: "Miroirs",
    price: 890,
    image: "/images/product-mirror.png",
    detailImage: "/images/detail-mirror.png",
    sizeLabel: "One size",
    video: "/videos/product-mirror.mp4",
    description:
      "An arch-shaped table mirror wrapped in a chunky hand-applied plaster frame. Lean it on a shelf or console — it throws the softest light across a room.",
    details: ["Plaster frame, float glass mirror", "H 42 cm × W 30 cm", "Free-standing or wall-hung", ...SHARED_DETAILS],
  },
  {
    id: "sculpture-silhouette",
    name: "Sculpture Silhouette",
    category: "Objets",
    price: 720,
    image: "/images/product-sculpture.png",
    detailImage: "/images/detail-sculpture.png",
    tag: "New",
    sizeLabel: "One size",
    video: "/videos/product-sculpture.mp4",
    description:
      "An abstract plaster figure with a curved, quiet posture. Cast and hand-sanded in our atelier, no two silhouettes carry exactly the same lines.",
    details: ["Cast plaster, matte white", "H 34 cm", "Each piece unique", ...SHARED_DETAILS],
  },
  {
    id: "bol-travertin",
    name: "Bol Travertin",
    category: "Objets",
    price: 540,
    image: "/images/product-bowl.png",
    detailImage: "/images/detail-bowl.png",
    sizeLabel: "One size",
    description:
      "Carved from a single block of Moroccan travertine, pores and veins left exactly as the stone decided. A catch-all, a fruit bowl, a centrepiece.",
    details: ["Solid travertine stone", "Ø 26 cm × H 10 cm", "Natural pores — every bowl unique", ...SHARED_DETAILS],
  },
  {
    id: "coussin-boucle",
    name: "Coussin Bouclé",
    category: "Textiles",
    price: 380,
    image: "/images/product-cushion.png",
    detailImage: "/images/detail-cushion.png",
    sizeLabel: "45 × 45 cm",
    description:
      "A deep, cloud-like bouclé cushion in undyed cream wool. The cover is woven on manual looms and closes with a hidden zip.",
    details: ["Wool bouclé cover, feather insert", "45 × 45 cm", "Cover machine-washable (30°)", ...SHARED_DETAILS],
  },
  {
    id: "porte-encens",
    name: "Porte-Encens Argile",
    category: "Objets",
    price: 190,
    image: "/images/product-incense.png",
    detailImage: "/images/detail-incense.png",
    tag: "Best seller",
    sizeLabel: "One size",
    description:
      "A minimal dark clay incense holder with a shallow ash groove. Comes with a starter set of ten cedar incense sticks from the Atlas.",
    details: ["Dark stoneware clay", "L 22 cm", "10 cedar incense sticks included", ...SHARED_DETAILS],
  },
  {
    id: "plaid-laine",
    name: "Plaid en Laine",
    category: "Textiles",
    price: 620,
    image: "/images/product-plaid.png",
    detailImage: "/images/detail-plaid.png",
    tag: "New",
    sizeLabel: "130 × 170 cm",
    description:
      "A chunky-knit throw in undyed cream wool with hand-twisted fringe. Heavy enough to calm an evening, light enough for summer nights on the terrace.",
    details: ["100% undyed wool", "130 × 170 cm", "Hand-twisted fringe", ...SHARED_DETAILS],
  },
  {
    id: "assiettes-ceramique",
    name: "Set d’Assiettes Céramique",
    category: "Céramique",
    price: 720,
    image: "/images/product-assiettes.png",
    detailImage: "/images/detail-assiettes.png",
    sizeLabel: "Set of 5",
    description:
      "Five dinner plates in a speckled cream glaze with raw clay rims. Stackable, dishwasher-safe, and quietly imperfect — the glaze pools differently on every plate.",
    details: ["Stoneware, speckled glaze", "Ø 27 cm each, set of 5", "Dishwasher & microwave safe", ...SHARED_DETAILS],
  },
  {
    id: "suspension-rotin",
    name: "Suspension Rotin",
    category: "Lumière",
    price: 980,
    image: "/images/product-suspension.png",
    detailImage: "/images/detail-suspension.png",
    sizeLabel: "One size",
    description:
      "A hand-woven rattan pendant that filters light into soft stripes across the ceiling. Woven by a family workshop in Marrakech from sun-dried cane.",
    details: ["Hand-woven natural rattan", "Ø 45 cm × H 30 cm", "2 m fabric cord, E27", ...SHARED_DETAILS],
  },
  {
    id: "duo-vases-mini",
    name: "Duo de Vases Mini",
    category: "Céramique",
    price: 320,
    image: "/images/product-vases-mini.png",
    detailImage: "/images/detail-vases-mini.png",
    sizeLabel: "Set of 2",
    description:
      "A terracotta and a cream bud vase, made to live side by side. One stem each is enough — they do the rest on a shelf, a desk, a windowsill.",
    details: ["Stoneware, matte glaze", "H 12 cm & H 10 cm", "Water-tight", ...SHARED_DETAILS],
  },
];

export const categories = [
  "All",
  ...Array.from(new Set(products.map((product) => product.category))),
];

export const galleryPanels = [
  { image: "/images/about.png", caption: "L’atelier", index: "01" },
  { image: "/images/product-sculpture.png", caption: "Formes", index: "02" },
  { image: "/images/collection-candles.png", caption: "Matière", index: "03" },
  { image: "/images/product-incense.png", caption: "Rituels", index: "04" },
  { image: "/images/product-bowl.png", caption: "Pierre", index: "05" },
];
