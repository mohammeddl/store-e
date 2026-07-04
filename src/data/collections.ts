export type Collection = {
  title: string;
  slug: string;
  image: string;
  pieces: number;
  note: string;
};

export const collections: Collection[] = [
  {
    title: "Céramique",
    slug: "ceramics",
    image: "/images/collection-ceramics.png",
    pieces: 24,
    note: "Hand-thrown vessels & vases",
  },
  {
    title: "Lumière",
    slug: "lighting",
    image: "/images/collection-lighting.png",
    pieces: 12,
    note: "Sculptural lamps for warm rooms",
  },
  {
    title: "Bougies",
    slug: "candles",
    image: "/images/collection-candles.png",
    pieces: 18,
    note: "Sculpted candles & soft scents",
  },
  {
    title: "Miroirs",
    slug: "mirrors",
    image: "/images/collection-mirrors.png",
    pieces: 9,
    note: "Organic shapes, honest light",
  },
];
