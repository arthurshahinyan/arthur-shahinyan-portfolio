# Arthur Shahinyan — Portfolio

Personal portfolio site built with Next.js 14, Tailwind CSS, Framer Motion, and Lucide React.
Inspired by Apple's Liquid Glass design language (iOS/macOS 26).

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Setup: SF Pro Fonts

The site uses **SF Pro Display** and **SF Pro Text** — Apple's system fonts.

1. Download the fonts from Apple's developer site:
   **https://developer.apple.com/fonts/**
   (Click "Download SF Pro")

2. After unzipping, locate the `.otf` or `.woff2` files and place them in:

   ```
   public/fonts/
   ```

   Expected filenames (rename if needed):

   | File | Weight |
   |------|--------|
   | `SF-Pro-Display-Regular.otf` | 400 |
   | `SF-Pro-Display-Medium.otf` | 500 |
   | `SF-Pro-Display-Semibold.otf` | 600 |
   | `SF-Pro-Display-Bold.otf` | 700 |
   | `SF-Pro-Text-Regular.otf` | 400 |
   | `SF-Pro-Text-Medium.otf` | 500 |
   | `SF-Pro-Text-Semibold.otf` | 600 |

   > **Note:** SF Pro is licensed for use on Apple platforms and developer tools only.
   > Do not redistribute the font files.

3. Restart the dev server. The fonts will load automatically via `@font-face` in `app/globals.css`.

Until the fonts are placed, the site falls back to `-apple-system` / `BlinkMacSystemFont` (i.e., SF Pro on macOS/iOS natively), so it will look correct on Apple devices regardless.

---

## Setup: Headshot

Replace the placeholder circle in the About section with your photo:

1. Add your headshot to `public/headshot.jpg` (recommended: 640×640px, square crop)
2. In `components/About.tsx`, find the comment:

   ```tsx
   {/* TODO: Replace with /public/headshot.jpg */}
   ```

3. Replace the placeholder `<div>` content with:

   ```tsx
   import Image from "next/image";
   // inside the circle div:
   <Image
     src="/headshot.jpg"
     alt="Arthur Shahinyan"
     fill
     className="object-cover"
     priority
   />
   ```

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 14 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |

---

## Project Structure

```
app/
  layout.tsx        — Root layout, metadata
  page.tsx          — Single-page entry point
  globals.css       — CSS variables, @font-face, glass utilities, animations

components/
  LiquidGlass.tsx   — Reusable Liquid Glass wrapper component
  Nav.tsx           — Sticky nav with scroll-aware glass effect
  Hero.tsx          — Full-viewport hero with mesh gradient + animated blobs
  About.tsx         — About section with headshot placeholder and skill pills
  BentoGrid.tsx     — Asymmetric bento grid of featured work cards
  Timeline.tsx      — Vertical experience timeline
  Contact.tsx       — Contact + footer section

public/
  fonts/            — Drop SF Pro font files here (see above)
  headshot.jpg      — Drop your headshot here (see above)
```

---

## Deployment

Deploy to Vercel:

```bash
npx vercel
```

Or push to GitHub and connect via the Vercel dashboard.
