export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  tag?: string;
  /** Shown when hovering the card (serotoninn-style price → size swap). */
  sizeLabel: string;
  /** Optional hover video (only some products have one). */
  video?: string;
};

export const products: Product[] = [
  {
    id: "vase-terra",
    name: "Vase Terra",
    category: "Céramique",
    price: 490,
    image: "/images/product-vase.png",
    tag: "Best seller",
    sizeLabel: "One size",
  },
  {
    id: "bougies-torsadees",
    name: "Duo de Bougies Torsadées",
    category: "Bougies",
    price: 260,
    image: "/images/product-candle.png",
    sizeLabel: "Set of 2",
  },
  {
    id: "lampe-globe",
    name: "Lampe Globe",
    category: "Lumière",
    price: 1240,
    image: "/images/product-lamp.png",
    tag: "New",
    sizeLabel: "One size",
  },
  {
    id: "miroir-arche",
    name: "Miroir Arche",
    category: "Miroirs",
    price: 890,
    image: "/images/product-mirror.png",
    sizeLabel: "One size",
    video: "/videos/product-mirror.mp4",
  },
  {
    id: "sculpture-silhouette",
    name: "Sculpture Silhouette",
    category: "Objets",
    price: 720,
    image: "/images/product-sculpture.png",
    tag: "New",
    sizeLabel: "One size",
    video: "/videos/product-sculpture.mp4",
  },
  {
    id: "bol-travertin",
    name: "Bol Travertin",
    category: "Objets",
    price: 540,
    image: "/images/product-bowl.png",
    sizeLabel: "One size",
  },
  {
    id: "coussin-boucle",
    name: "Coussin Bouclé",
    category: "Textiles",
    price: 380,
    image: "/images/product-cushion.png",
    sizeLabel: "45 × 45 cm",
  },
  {
    id: "porte-encens",
    name: "Porte-Encens Argile",
    category: "Objets",
    price: 190,
    image: "/images/product-incense.png",
    tag: "Best seller",
    sizeLabel: "One size",
  },
];

export const galleryPanels = [
  { image: "/images/about.png", caption: "L’atelier", index: "01" },
  { image: "/images/product-sculpture.png", caption: "Formes", index: "02" },
  { image: "/images/collection-candles.png", caption: "Matière", index: "03" },
  { image: "/images/product-incense.png", caption: "Rituels", index: "04" },
  { image: "/images/product-bowl.png", caption: "Pierre", index: "05" },
];
