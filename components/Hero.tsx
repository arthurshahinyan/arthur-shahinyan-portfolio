"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: EASE },
  }),
};

export default function Hero() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (scrolled) return;
    const onScroll = () => {
      if (window.scrollY > 0) setScrolled(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [scrolled]);

  return (
    <section
      id="hero"
      className="relative h-screen flex flex-col items-center justify-start pt-[160px] sm:justify-center sm:pt-0 overflow-hidden bg-white"
      aria-label="Introduction"
    >
      {/* ── Apple Card-inspired mesh gradient ───────────────────────────── */}
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        {/* Periwinkle blue — top left */}
        <div
          className="animate-blob absolute -top-40 -left-40 h-[640px] w-[640px] rounded-full filter blur-3xl"
          style={{ background: "#b8c8f0", opacity: 0.28 }}
        />
        {/* Warm gold — top right */}
        <div
          className="animate-blob animation-delay-2000 absolute -top-20 -right-32 h-[520px] w-[520px] rounded-full filter blur-3xl"
          style={{ background: "#f0d090", opacity: 0.24 }}
        />
        {/* Coral / salmon — bottom right */}
        <div
          className="animate-blob animation-delay-4000 absolute -bottom-32 right-0 h-[580px] w-[580px] rounded-full filter blur-3xl"
          style={{ background: "#f0a098", opacity: 0.22 }}
        />
        {/* Soft pink-purple — bottom left */}
        <div
          className="animate-blob absolute -bottom-20 -left-20 h-[480px] w-[480px] rounded-full filter blur-3xl"
          style={{ background: "#e0b0e8", opacity: 0.18, animationDelay: "3s" }}
        />
      </div>

      {/* ── Hero Content ─────────────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        {/* Headline */}
        <motion.h1
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="font-sf-display font-bold tracking-tightest text-[#1d1d1f] text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.04] mb-6"
        >
          Not your average
          <br />
          <span
            style={{
              background: "linear-gradient(95deg, #8faee0 0%, #c88ccc 40%, #e87890 70%, #f0a070 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >college student.</span>
        </motion.h1>

        {/* Subhead */}
        <motion.p
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="font-sf-text font-normal text-[#6e6e73] text-[24px] leading-[1.4] tracking-[-0.012em] mb-10 max-w-2xl mx-auto"
        >
          I design for Apple and Microsoft.
          <br />
         I have 5 years of IT experience.
          <br />
          I study Informatics @ UCI.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#work"
            onClick={(e) => {
              const target = document.querySelector("#work") as HTMLElement | null;
              if (target) {
                e.preventDefault();
                window.scrollTo({
                  top: target.getBoundingClientRect().top + window.scrollY + 36,
                  behavior: "smooth",
                });
              }
            }}
            className="
              group flex items-center gap-2
              rounded-full bg-[#0071e3] px-8 py-3
              font-sf-text text-[19px] font-medium text-white
              hover:bg-[#0077ed] active:scale-[0.98]
              transition-all duration-200 ease-out
              shadow-[0_4px_16px_rgba(0,113,227,0.25)]
            "
          >
            See my work
          </a>
          <a
            href="#about"
            onClick={(e) => {
              if (window.matchMedia("(min-width: 768px)").matches) {
                const target = document.querySelector("#about") as HTMLElement | null;
                if (target) {
                  e.preventDefault();
                  window.scrollTo({
                    top: target.getBoundingClientRect().top + window.scrollY + 36,
                    behavior: "smooth",
                  });
                }
              }
            }}
            className="group flex items-center rounded-full px-8 py-3 font-sf-text text-[19px] font-medium active:scale-[0.98] transition-all duration-300 ease-out"
            style={{
              background: "transparent",
              border: "1px solid #0071e3",
              color: "#0071e3",
              boxShadow: "none",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "#0071e3";
              el.style.color = "#ffffff";
              el.style.boxShadow = "0 4px 16px rgba(0,113,227,0.30)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "transparent";
              el.style.color = "#0071e3";
              el.style.boxShadow = "none";
            }}
          >
            See me
            <span
              className="inline-block max-w-0 overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:max-w-[1.5em] group-hover:opacity-100 group-hover:ml-1"
              aria-hidden="true"
            >
              <img src="/emoji-eyes.png" alt="👀" className="inline h-[1em] w-[1em] align-middle" draggable={false} />
            </span>
          </a>
        </motion.div>
      </div>

      {/* ── Scroll indicator ─────────────────────────────────────────────── */}
      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        onClick={() => {
          const target = document.querySelector("#about") as HTMLElement | null;
          if (!target) return;
          const offset = window.matchMedia("(min-width: 768px)").matches ? 36 : 0;
          window.scrollTo({
            top: target.getBoundingClientRect().top + window.scrollY + offset,
            behavior: "smooth",
          });
        }}
        aria-label="Scroll to about section"
        className="absolute bottom-[160px] sm:bottom-[40px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer bg-transparent border-0 p-2"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ opacity: scrolled ? 1 : 0.85 }}
          className="text-[28px] transition-opacity duration-300"
        ><img src="/emoji-point-down.png" alt="👇" className="inline h-[28px] w-[28px] align-middle" draggable={false} /></motion.span>
      </motion.button>
    </section>
  );
}
