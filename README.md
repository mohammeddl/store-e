# Sérène — Maison de Décoration

A decoration store landing experience inspired by [serotoninn.com](https://serotoninn.com):
butter-smooth scrolling, editorial layouts, a custom cursor, and calm parallax motion.

## Stack

| Layer      | Tech                                                        |
| ---------- | ----------------------------------------------------------- |
| Framework  | Next.js 16 (App Router) + React 19 + TypeScript             |
| Styling    | Tailwind CSS v4 (design tokens in `globals.css` `@theme`)   |
| Motion     | GSAP 3 (ScrollTrigger + SplitText) + `@gsap/react` useGSAP  |
| Scrolling  | Lenis, driven by the GSAP ticker (single rAF loop)          |
| Slider     | Embla Carousel (free-drag product slider)                   |
| Images     | AI-generated (Gemini 2.5 Flash Image via OpenRouter), local in `public/images` |

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Folder structure

```
src/
├── app/
│   ├── layout.tsx            # Fonts (Fraunces + Manrope), providers, header/footer shell
│   ├── page.tsx              # Home: composes all sections
│   └── globals.css           # Tailwind v4 theme tokens, keyframes, utilities
├── components/
│   ├── layout/
│   │   ├── Header.tsx        # Fixed header — hides on scroll down, GSAP mobile menu
│   │   └── Footer.tsx        # Newsletter, link columns, giant brand word reveal
│   ├── providers/
│   │   └── SmoothScroll.tsx  # Lenis ↔ GSAP ScrollTrigger sync
│   ├── sections/
│   │   ├── Hero.tsx          # SplitText masked headline, image zoom + scroll parallax
│   │   ├── Collections.tsx   # Asymmetric grid, clip-path curtain reveals, inner parallax
│   │   ├── HorizontalGallery.tsx # Pinned horizontal scroll (desktop) / swipe (mobile)
│   │   ├── BestSellers.tsx   # Embla free-drag slider, progress bar, magnetic arrows
│   │   ├── Manifesto.tsx     # Line-by-line statement reveal + parallax atelier image
│   │   └── CTA.tsx           # Full-bleed parallax banner + magnetic button
│   ├── product/
│   │   └── ProductCard.tsx   # Hover zoom + quick-add bar slide-up
│   └── ui/
│       ├── Cursor.tsx        # Custom cursor: dot + lagging ring, `data-cursor` labels
│       ├── Magnetic.tsx      # Magnetic hover wrapper for buttons
│       ├── Marquee.tsx       # Seamless infinite marquee
│       ├── Preloader.tsx     # Brand letters intro + curtain lift
│       └── Button.tsx        # Pill button with sliding hover fill
├── data/
│   ├── site.ts               # Brand, nav, marquee, footer content
│   ├── hero.ts               # Hero image cycle slides
│   ├── collections.ts        # Collection cards
│   └── products.ts           # Products (+ size labels, hover videos) + gallery panels
└── lib/
    ├── gsap.ts               # Central GSAP plugin registration
    └── utils.ts              # cn(), formatPrice()
```

## Animation notes

- **Hero cycler** — 5 campaign images stacked in a center column; every ~2.4s the next
  slide rises bottom → top (GSAP `yPercent` tweens chained with `delayedCall`), with the
  outgoing slide drifting up slower for depth. The mono counter updates on each cycle.
- **Product cards** — hovering swaps the price for the size label, shows the AI-generated
  lips `[ CLICK ]` cursor (`data-cursor-img`), and on the two middle products plays a
  ~5s looping MP4 (AI frames cross-faded with ffmpeg, in `public/videos/`).

- **Smooth scroll** — Lenis runs inside GSAP's ticker and pushes updates to
  ScrollTrigger, so pinning/scrubbing never drifts out of sync.
- **Custom cursor** — add `data-cursor="Any label"` to any element to get the big
  filled badge (used for "Explore" on collections and "Drag" on the slider).
  Plain links/buttons get the enlarged ring automatically. Touch devices are untouched.
- **SplitText** is free as of GSAP 3.13 — headlines use `type: "lines", mask: "lines"`
  for the masked line reveals, always after `document.fonts.ready`.
- **Horizontal gallery** — `gsap.matchMedia()` pins and scrubs on `lg+` screens only;
  below that it degrades to a native snap-scroll swiper.

## Regenerating images

Images were generated with `google/gemini-2.5-flash-image` through the OpenRouter
chat-completions API (`modalities: ["image", "text"]`) and saved to `public/images/`.
Keep your API key in an environment variable — never commit it.
