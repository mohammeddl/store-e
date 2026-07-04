"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

type Mode = "default" | "link" | "label" | "image";

/**
 * Custom cursor: an instant dot + a lagging ring.
 * - Links/buttons grow the ring.
 * - `data-cursor="Some text"` turns the ring into a filled badge with that text.
 * - `data-cursor-img="/path.png"` replaces the cursor with that image
 *   (serotoninn-style lips [CLICK] over product cards).
 * Only active on fine pointers (mouse); untouched on touch devices.
 */
export default function Cursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      if (!window.matchMedia("(pointer: fine)").matches) return;

      document.documentElement.classList.add("has-cursor");

      const dot = dotRef.current!;
      const ring = ringRef.current!;
      const label = labelRef.current!;
      const img = imgRef.current!;

      gsap.set([dot, ring, img], { xPercent: -50, yPercent: -50, opacity: 0 });
      gsap.set(img, { scale: 0.4, rotate: -12 });

      const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
      const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
      const ringX = gsap.quickTo(ring, "x", { duration: 0.55, ease: "power3.out" });
      const ringY = gsap.quickTo(ring, "y", { duration: 0.55, ease: "power3.out" });
      const imgX = gsap.quickTo(img, "x", { duration: 0.3, ease: "power3.out" });
      const imgY = gsap.quickTo(img, "y", { duration: 0.3, ease: "power3.out" });

      let visible = false;
      let mode: Mode = "default";

      const onMove = (e: MouseEvent) => {
        if (!visible) {
          visible = true;
          gsap.set([dot, ring, img], { x: e.clientX, y: e.clientY });
          gsap.to([dot, ring], { opacity: 1, duration: 0.35, ease: "power2.out" });
        }
        dotX(e.clientX);
        dotY(e.clientY);
        ringX(e.clientX);
        ringY(e.clientY);
        imgX(e.clientX);
        imgY(e.clientY);
      };

      const hideImage = () => {
        gsap.to(img, { opacity: 0, scale: 0.4, rotate: -12, duration: 0.25, ease: "power2.in" });
      };

      const setMode = (next: Mode, value = "") => {
        if (next === mode && next !== "label" && next !== "image") return;
        mode = next;

        if (next === "image") {
          if (img.getAttribute("src") !== value) img.setAttribute("src", value);
          gsap.to(img, {
            opacity: 1,
            scale: 1,
            rotate: 0,
            duration: 0.45,
            ease: "back.out(1.8)",
          });
          gsap.to([ring, dot], { opacity: 0, duration: 0.2 });
          gsap.to(label, { opacity: 0, duration: 0.15 });
          return;
        }

        hideImage();

        if (next === "label") {
          label.textContent = value;
          gsap.to(ring, {
            width: 92,
            height: 92,
            backgroundColor: "rgba(32, 28, 22, 0.92)",
            borderColor: "rgba(32, 28, 22, 0)",
            opacity: 1,
            duration: 0.4,
            ease: "power3.out",
          });
          gsap.to(label, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" });
          gsap.to(dot, { opacity: 0, duration: 0.2 });
        } else if (next === "link") {
          gsap.to(ring, {
            width: 56,
            height: 56,
            backgroundColor: "rgba(32, 28, 22, 0)",
            borderColor: "rgba(139, 131, 117, 0.9)",
            opacity: 1,
            duration: 0.4,
            ease: "power3.out",
          });
          gsap.to(label, { opacity: 0, scale: 0.6, duration: 0.2 });
          gsap.to(dot, { opacity: 1, duration: 0.2 });
        } else {
          gsap.to(ring, {
            width: 36,
            height: 36,
            backgroundColor: "rgba(32, 28, 22, 0)",
            borderColor: "rgba(139, 131, 117, 0.6)",
            opacity: 1,
            duration: 0.4,
            ease: "power3.out",
          });
          gsap.to(label, { opacity: 0, scale: 0.6, duration: 0.2 });
          gsap.to(dot, { opacity: 1, duration: 0.2 });
        }
      };

      const onOver = (e: MouseEvent) => {
        const target = e.target as Element | null;
        if (!target || !(target instanceof Element)) return;

        const image = target.closest<HTMLElement>("[data-cursor-img]");
        if (image?.dataset.cursorImg) {
          setMode("image", image.dataset.cursorImg);
          return;
        }
        const labelled = target.closest<HTMLElement>("[data-cursor]");
        if (labelled?.dataset.cursor) {
          setMode("label", labelled.dataset.cursor);
          return;
        }
        if (target.closest("a, button, [role='button'], input, textarea, label")) {
          setMode("link");
          return;
        }
        setMode("default");
      };

      const onDown = () => gsap.to([ring, img], { scale: 0.85, duration: 0.2, ease: "power2.out" });
      const onUp = () =>
        gsap.to([ring, img], {
          scale: (i: number, el: Element) => (el === img && mode !== "image" ? 0.4 : 1),
          duration: 0.3,
          ease: "power2.out",
        });

      window.addEventListener("mousemove", onMove, { passive: true });
      document.addEventListener("mouseover", onOver, { passive: true });
      window.addEventListener("mousedown", onDown);
      window.addEventListener("mouseup", onUp);

      return () => {
        window.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseover", onOver);
        window.removeEventListener("mousedown", onDown);
        window.removeEventListener("mouseup", onUp);
        document.documentElement.classList.remove("has-cursor");
      };
    },
    { scope: rootRef }
  );

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-90 hidden [@media(pointer:fine)]:block"
    >
      <div
        ref={ringRef}
        className="fixed top-0 left-0 flex h-9 w-9 items-center justify-center rounded-full border border-stone/60 will-change-transform"
      >
        <span
          ref={labelRef}
          className="text-[10px] font-medium tracking-[0.2em] uppercase text-cream opacity-0"
        />
      </div>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-clay will-change-transform"
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny decorative cursor sprite */}
      <img
        ref={imgRef}
        alt=""
        className="fixed top-0 left-0 w-24 will-change-transform md:w-28"
      />
    </div>
  );
}
