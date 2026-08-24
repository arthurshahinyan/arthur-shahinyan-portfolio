"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import DarkModeToggle from "./DarkModeToggle";

const navLinks = [
  { label: "About",   href: "#about",   id: "about" },
  { label: "Work",    href: "#work",    id: "work" },
  { label: "Contact", href: "#contact", id: "contact" },
];

/* Breathing room between the bottom of the nav and the first line of a
   section — the eyebrow label, not the section's padding box. */
const GAP_MOBILE = 28;
const GAP_DESKTOP = 36;

/* Slack so the click and the highlight agree on the pixel. */
const SLACK = 2;

/* Every section that owns a snap point, including the one with no nav link. */
const SNAP_IDS = ["about", "work", "experience", "contact"];

/* Document-space top edge. offsetTop is layout-based, so it ignores the
   framer-motion transforms these sections animate in with — getBoundingClientRect
   would report whatever the entrance animation is currently doing. */
function docTop(el: HTMLElement): number {
  let y = 0;
  let node: HTMLElement | null = el;
  while (node) {
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return y;
}

/* Same idea, but stopping at an ancestor — and transform-free, so the header's
   entrance animation doesn't skew the reading. */
function offsetWithin(el: HTMLElement, ancestor: HTMLElement): number {
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== ancestor) {
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return y;
}

export default function Nav() {
  const [active, setActive] = useState<string>("about");
  const headerRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const pill = pillRef.current;
    if (!header || !pill) return;

    const snapSections = SNAP_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const navSections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!navSections.length) return;

    // Per section: where its top edge should sit in the viewport once snapped,
    // and where its top edge lives in the document.
    const snapY = new Map<string, number>();
    const tops = new Map<string, number>();

    /* Style writes are guarded: re-writing scroll-margin-top on a section while
       a smooth scroll is heading for it makes mobile browsers re-evaluate the
       scroll in flight, which reads as the page stuttering or jumping. The
       observers below fire during that scroll (the active pill's font-weight
       changes its width), so every write here has to be a no-op unless the
       number genuinely moved. */
    const written = new Map<string, string>();
    const write = (key: string, value: string, apply: (v: string) => void) => {
      if (written.get(key) === value) return;
      written.set(key, value);
      apply(value);
    };

    const measure = () => {
      const stickyTop = parseFloat(getComputedStyle(header).top) || 0;
      const navBottom = stickyTop + header.offsetHeight;
      // Centre of the links pill specifically — on narrow phones the pill wraps
      // onto its own row, and the header's own middle would land on the seam
      // between the two rows instead of through the pills.
      const pillMiddle =
        stickyTop + offsetWithin(pill, header) + pill.offsetHeight / 2;
      const gap = window.innerWidth >= 768 ? GAP_DESKTOP : GAP_MOBILE;
      const root = document.documentElement.style;

      write("--nav-snap", `${Math.round(navBottom + gap)}px`, (v) =>
        root.setProperty("--nav-snap", v)
      );

      for (const section of snapSections) {
        // Distance from the section's box top down to its first line of content.
        // Sections carry 80–140px of top padding, so snapping the box edge would
        // park the label most of a screen below the nav.
        const anchor = section.querySelector<HTMLElement>("[data-snap-anchor]");
        const inner = anchor ? docTop(anchor) - docTop(section) : 0;

        // Contact is the exception: it has no anchor, and what reads as its edge
        // is the seam where the page background meets the footer's grey. That
        // seam lands on the nav pills' centre line, not below the nav.
        const y =
          section.id === "contact"
            ? Math.round(pillMiddle)
            : Math.round(navBottom + gap - inner);

        snapY.set(section.id, y);
        tops.set(section.id, docTop(section));
        write(section.id, `${y}px`, (v) => {
          section.style.scrollMarginTop = v;
        });

        if (section.id === "contact") {
          // The footer needs enough height to pull its own snap point up to the
          // nav; otherwise the page runs out of scroll before it gets there.
          write("--contact-snap-y", `${y}px`, (v) =>
            root.setProperty("--contact-snap-y", v)
          );
        }
      }
    };

    const update = () => {
      const scrolled = window.scrollY;
      let current = navSections[0].id;
      for (const section of navSections) {
        const top = (tops.get(section.id) ?? 0) - scrolled;
        if (top <= (snapY.get(section.id) ?? 0) + SLACK) current = section.id;
      }
      // Belt and braces: if the page ends before Contact can reach its snap
      // point, the last thing on screen is still Contact.
      const atBottom =
        window.innerHeight + scrolled >=
        document.documentElement.scrollHeight - SLACK;
      if (atBottom) current = "contact";
      setActive(current);
    };

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };
    // Coalesce the observers — several of them can fire for one layout pass.
    let measureFrame = 0;
    const remeasure = () => {
      if (measureFrame) return;
      measureFrame = requestAnimationFrame(() => {
        measureFrame = 0;
        measure();
        update();
      });
    };

    // A phone hiding or showing its toolbar fires resize at the same width. That
    // happens constantly while scrolling, and none of these measurements depend
    // on viewport height, so only a real width change is worth re-measuring for.
    let lastWidth = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      remeasure();
    };

    measure();
    update();

    // Nav height changes with the font swap and the narrow-phone wrap; section
    // offsets change as images and cards settle in.
    const ro = new ResizeObserver(remeasure);
    ro.observe(header);
    ro.observe(pill);
    ro.observe(document.body);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      if (measureFrame) cancelAnimationFrame(measureFrame);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <motion.header
      ref={headerRef}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className="site-nav"
      role="banner"
    >
      {/* Name — plain text, left, not interactive */}
      <span className="site-nav__name">Arthur Shahinyan</span>

      {/* Links pill + theme toggle, grouped so they wrap together on narrow phones */}
      <div className="site-nav__right">
        <nav ref={pillRef} aria-label="Primary navigation" className="site-nav__pill">
          <ul>
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="site-nav__link"
                  aria-current={active === link.id ? "page" : undefined}
                  data-active={active === link.id ? "true" : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <DarkModeToggle />
      </div>
    </motion.header>
  );
}
