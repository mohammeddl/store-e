import type { Metadata } from "next";
import { Anton, Fraunces, Manrope, Space_Mono } from "next/font/google";
import "./globals.css";

import SmoothScroll from "@/components/providers/SmoothScroll";
import { CartProvider } from "@/components/providers/CartProvider";
import Cursor from "@/components/ui/Cursor";
import Preloader from "@/components/ui/Preloader";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BagDrawer from "@/components/cart/BagDrawer";
import { site } from "@/data/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} ${anton.variable} ${spaceMono.variable} antialiased`}
    >
      <body>
        <SmoothScroll>
          <CartProvider>
            <Preloader />
            <Cursor />
            <Header />
            <main>{children}</main>
            <Footer />
            <BagDrawer />
          </CartProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
