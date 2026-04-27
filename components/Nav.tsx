"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useDarkMode } from "./useDarkMode";

const navLinks = [
  { label: "About",   href: "#about",   offset: 36 },
  { label: "Work",    href: "#work",    offset: 36 },
  { label: "Contact", href: "#contact", offset: -45 },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { dark } = useDarkMode();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-5 pt-5"
      role="banner"
    >
      {/* ── Nav pill ─────────────────────────────────────────── */}
      <nav aria-label="Primary navigation" className="w-full max-w-4xl">
        <div
          className={`
            relative flex items-center justify-between px-6
            transition-all duration-500 ease-out
            py-3.5
          `}
          style={{
            borderRadius: 20,
            background: dark
              ? (scrolled ? "rgba(22,22,26,0.72)" : "rgba(22,22,26,0.62)")
              : (scrolled ? "rgba(252,252,253,0.85)" : "rgba(250,250,252,0.78)"),
            backdropFilter: "blur(32px) saturate(200%) brightness(1.02)",
            WebkitBackdropFilter: "blur(32px) saturate(200%) brightness(1.02)",
            border: dark
              ? "1px solid rgba(255,255,255,0.12)"
              : "1px solid rgba(0,0,0,0.09)",
            boxShadow: dark
              ? (scrolled
                  ? "inset 0 1px 0 rgba(255,255,255,0.18), inset 0 0 0 1px rgba(255,255,255,0.04), 0 8px 32px rgba(0,0,0,0.55), 0 2px 8px rgba(0,0,0,0.45)"
                  : "inset 0 1px 0 rgba(255,255,255,0.18), inset 0 0 0 1px rgba(255,255,255,0.04), 0 4px 20px rgba(0,0,0,0.45), 0 1px 4px rgba(0,0,0,0.35)")
              : (scrolled
                  ? "0 1px 0 rgba(255,255,255,0.9) inset, 0 8px 32px rgba(0,0,0,0.10), 0 2px 8px rgba(0,0,0,0.07)"
                  : "0 1px 0 rgba(255,255,255,0.9) inset, 0 4px 20px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.05)"),
          }}
        >
          {/* Specular top-edge highlight */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{
              background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.95) 30%, rgba(255,255,255,1) 50%, rgba(255,255,255,0.95) 70%, transparent 100%)",
              borderRadius: "20px 20px 0 0",
            }}
            aria-hidden="true"
          />

          {/* Name */}
          <a
            href="#"
            className="inline-block text-left font-sf-display font-semibold text-[16px] tracking-tight text-[#1d1d1f] hover:opacity-55 transition-opacity duration-200 relative z-10 leading-snug whitespace-nowrap"
            aria-label="Arthur Shahinyan — home"
          >
            Arthur Shahinyan
          </a>

          {/* Links */}
          <ul className="relative z-10 flex items-center gap-0.5 list-none m-0 p-0">
            {navLinks.map((link) => (
              <li key={link.label} className={link.label === "About" ? "hidden md:block" : ""}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    if (window.matchMedia("(min-width: 768px)").matches) {
                      const target = document.querySelector(link.href) as HTMLElement | null;
                      if (target) {
                        e.preventDefault();
                        window.scrollTo({
                          top: target.getBoundingClientRect().top + window.scrollY + link.offset,
                          behavior: "smooth",
                        });
                      }
                    }
                  }}
                  className="block px-4 py-1.5 rounded-full text-[14px] font-sf-text font-medium text-[#6e6e73] hover:text-[#1d1d1f] transition-colors duration-200"
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = dark
                      ? "rgba(255,255,255,0.08)"
                      : "rgba(0,0,0,0.05)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </motion.header>
  );
}
