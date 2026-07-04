import type { Metadata } from "next";
import ShopGrid from "@/components/shop/ShopGrid";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Shop all — ${site.name}`,
  description: `All ${site.name} pieces: handcrafted ceramics, lighting, candles, mirrors and objects.`,
};

export default function ShopPage() {
  return <ShopGrid />;
}
