"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import dynamic from "next/dynamic";
const PhotoLightbox = dynamic(() => import("./PhotoLightbox"), { ssr: false });
const ProjectDetailModal = dynamic(() => import("./ProjectDetailModal"), { ssr: false });
import { useDarkMode } from "./useDarkMode";

interface ProjectDetail {
  videoSrc?: string;
  videoPoster?: string;
  overview?: string;
  comparisons?: {
    beforeSrc: string;
    afterSrc: string;
    caption?: string;
    beforeLabel?: string;
    afterLabel?: string;
  }[];
}

interface BentoCard {
  id: string;
  title: string;
  description: string;
  bullets?: { label: string; text: string }[];
  tag: string;
  logo: "apple" | "microsoft" | "other";
  photos?: string[];
  captions?: string[];
  isGlass?: boolean;
  colSpan?: string;
  rowSpan?: string;
  mobileOrder?: string;
  bg: string;
  bgDark: string;
  detail?: ProjectDetail;
}

const cards: BentoCard[] = [
  {
    id: "ux-apple",
    title: "UX Designer Career Experience",
    tag: "Apple · Cupertino, CA",
    description:
      "I shipped two complex supply chain applications, from blank Sketch files to final production. I conducted user research, experimented with information architecture, designed wireframes, and continuously iterated on them. I then worked alongside other designers, engineering, and management to keep workflows lean, design consistent, and technical feasibility in mind.",
    bullets: [
      { label: "Generative AI.", text: "Designed AI features to reduce decision fatigue and increase efficiency. On the developer side, I transformed my static Sketch mockups into clickable, interactive prototypes using Gemini." },
      { label: "Mentorship.", text: "Led a call of designers, engineers, and managers through my generative AI workflow and did a final presentation on my biggest learnings." },
      { label: "Brand identity.", text: "I also designed multiple logos and a full visual identity for a brand new product." },
    ],
    logo: "apple",
    colSpan: "md:col-start-1 md:col-span-2",
    rowSpan: "md:row-start-3 md:row-span-1",
    mobileOrder: "order-2 md:order-none",
    bg: "linear-gradient(135deg, #e3edfb 0%, #c0d4f3 50%, #9eb8e8 100%)",
    bgDark:
      "linear-gradient(180deg, #17171b 0%, #0c0c10 100%)",
  },
  {
    id: "technical-expert",
    title: "Technical Expert",
    tag: "Apple · Costa Mesa, CA",
    description: "I own the end-to-end customer support and repair journey at one of the busiest Apple Stores in the world, Apple South Coast Plaza.",
    logo: "apple",
    colSpan: "md:col-start-3 md:col-span-1",
    rowSpan: "md:row-start-1 md:row-span-1",
    mobileOrder: "order-3 md:order-none",
    bg: "linear-gradient(135deg, #f8d8d4 0%, #f4c8c4 100%)",
    bgDark:
      "linear-gradient(180deg, #17171b 0%, #0c0c10 100%)",
  },
  {
    id: "wwdc",
    title: "WWDC 2024 Event Support",
    tag: "Apple · Cupertino, CA",
    description: "I was one of ~100 selected from all of Apple Retail to serve as point of contact for 2,000+ attendees including developers and executives at Apple Park.",
    logo: "apple",
    mobileOrder: "order-4 md:order-none",
    photos: ["/wwdc-1.webp", "/wwdc-2.webp", "/wwdc-3.webp", "/wwdc-4.webp"],
    captions: ["", "", "", ""],
    colSpan: "md:col-start-3 md:col-span-1",
    rowSpan: "md:row-start-2 md:row-span-2",
    bg: "linear-gradient(160deg, #faebd0 0%, #f5ddb0 100%)",
    bgDark:
      "linear-gradient(180deg, #17171b 0%, #0c0c10 100%)",
  },
  {
    id: "microsoft",
    title: "UX Engineer — UCI Senior Capstone",
    tag: "Microsoft · Irvine, CA",
    description:
      "Microportal is a platform that connects universities and Microsoft teams for project collaboration, replacing scattered email threads with structured matchmaking. My team at UCI was tasked with building a fully functional web app from nothing but basic wireframes handed off by Purdue UX. I spearheaded Copilot integration as a feature, and took ownership of the UI overhaul — restructuring layouts, refining typography and spacing, aligning everything to Microsoft's Fluent Design System, and translating it all into production-ready Next.js from scratch.",
    bullets: [
      { label: "High-fidelity design.", text: "Transforming low-fidelity wireframes from the Purdue UX team into production-ready mockups, refining typography, color, spacing, and layout while restructuring user flows to align with Microsoft's Fluent Design System." },
      { label: "AI-assisted prototyping.", text: "Rapidly iterating from concept to interactive prototypes using AI-assisted workflows, building front-end implementations that translate design decisions into functional UI." },
      { label: "Cross-team collaboration.", text: "Working directly with Microsoft partners throughout the project lifecycle, aligning with stakeholders on AI-powered features and preparing an elevator pitch for presentation at an Irvine expo." },
    ],
    logo: "microsoft",
    isGlass: true,
    colSpan: "md:col-start-1 md:col-span-2",
    rowSpan: "md:row-start-1 md:row-span-2",
    mobileOrder: "order-1 md:order-none",
    bg: "linear-gradient(145deg, #cdd8f4 0%, #d4c8f0 50%, #e0c8ec 100%)",
    bgDark:
      "linear-gradient(180deg, #17171b 0%, #0c0c10 100%)",
    detail: {
      videoSrc: "/bruh.mp4",
      videoPoster: "/bruh-poster.webp",
      overview:
        "Microportal is a platform that connects universities and Microsoft teams for project collaboration, replacing scattered email threads with structured matchmaking. Our team was tasked with building a fully functional web app from nothing but basic wireframes handed off by Purdue UX. I spearheaded Copilot integration as a feature, and took ownership of the UI overhaul — restructuring layouts, refining typography and spacing, aligning everything to Microsoft's Fluent Design System, and translating it all into production-ready Next.js from scratch.",
      comparisons: [
        {
          beforeSrc: "/og1.webp",
          afterSrc: "/better1.webp",
          beforeLabel: "Purdue UX Handoff",
          afterLabel: "UCI Alpha Build",
          caption: "Landing page — wireframe to production",
        },
        {
          beforeSrc: "/og2.webp",
          afterSrc: "/better2.webp",
          beforeLabel: "Purdue UX Handoff",
          afterLabel: "UCI Alpha Build",
          caption: "Proposal submission flow",
        },
        {
          beforeSrc: "/og3.webp",
          afterSrc: "/better3.webp",
          beforeLabel: "Purdue UX Handoff",
          afterLabel: "UCI Alpha Build",
          caption: "Project matching dashboard",
        },
      ],
    },
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

function BentoCard({ card }: { card: BentoCard }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [cardMuted, setCardMuted] = useState(true);
  const [, setVideoStarted] = useState(false);
  const firstUnmute = useRef(true);
  const fadeRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const cardVideoRef = useRef<HTMLVideoElement>(null);
  const cardContainerRef = useRef<HTMLDivElement>(null);
  const { dark: isDark } = useDarkMode();

  useEffect(() => {
    const video = cardVideoRef.current;
    if (!video) return;
    video.currentTime = 23;
    video.pause();

    let timer: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = setTimeout(() => {
            video.play();
            setVideoStarted(true);
          }, 5000);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(video);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);
  const hasPhotos = card.photos && card.photos.length > 0;
  const hasDetail = !!card.detail;
  const hasInlineVideo = hasDetail && !!card.detail?.videoSrc;

  const cardBg = isDark ? card.bgDark : card.bg;
  const tintedCards: Record<string, { ring: string; ringHover: string; shadow: string; shadowHover: string }> = {
    "ux-apple": {
      ring: "rgba(140, 165, 220, 0.35)",
      ringHover: "rgba(140, 165, 220, 0.45)",
      shadow: "rgba(80, 110, 180, 0.08)",
      shadowHover: "rgba(80, 110, 180, 0.18)",
    },
    "technical-expert": {
      ring: "rgba(220, 150, 140, 0.35)",
      ringHover: "rgba(220, 150, 140, 0.45)",
      shadow: "rgba(180, 90, 80, 0.08)",
      shadowHover: "rgba(180, 90, 80, 0.18)",
    },
    "wwdc": {
      ring: "rgba(220, 180, 100, 0.35)",
      ringHover: "rgba(220, 180, 100, 0.45)",
      shadow: "rgba(180, 140, 60, 0.08)",
      shadowHover: "rgba(180, 140, 60, 0.18)",
    },
  };
  const tint = tintedCards[card.id];
  const cardBorder = isDark
    ? "1px solid rgba(255,255,255,0.06)"
    : tint
      ? "none"
      : "1px solid rgba(0,0,0,0.07)";
  const restShadow = isDark
    ? "0 2px 16px rgba(0,0,0,0.45), 0 1px 4px rgba(0,0,0,0.3)"
    : tint
      ? `inset 0 0 0 1.5px ${tint.ring}, 0 2px 16px ${tint.shadow}, 0 1px 4px ${tint.shadow}`
      : "0 2px 16px rgba(0,0,0,0.05), 0 1px 4px rgba(0,0,0,0.04)";
  const hoverShadow = isDark
    ? restShadow
    : tint
      ? `inset 0 0 0 1.5px ${tint.ringHover}, 0 16px 48px ${tint.shadowHover}, 0 4px 12px ${tint.shadowHover}`
      : "0 16px 48px rgba(0,0,0,0.09), 0 4px 12px rgba(0,0,0,0.05)";

  if (hasInlineVideo) {
    return (
      <>
        <motion.article
          variants={cardVariants}
          className={`
            bento-glow-microsoft group relative rounded-3xl cursor-pointer overflow-visible
            ${card.colSpan ?? ""} ${card.rowSpan ?? ""} ${card.mobileOrder ?? ""}
            transition-all duration-300 ease-out
            hover:-translate-y-1
          `}
          style={{
            background: "#111",
            border: "none",
            boxShadow: restShadow,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.boxShadow = hoverShadow;
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.boxShadow = restShadow;
          }}
          onClick={() => {
            if (cardVideoRef.current) cardVideoRef.current.pause();
            setDetailOpen(true);
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              if (cardVideoRef.current) cardVideoRef.current.pause();
              setDetailOpen(true);
            }
          }}
          aria-label={card.title}
        >
          <div ref={cardContainerRef} className="relative w-full h-full flex items-center justify-center bg-black rounded-3xl overflow-hidden">
          <video
            ref={cardVideoRef}
            src={card.detail!.videoSrc}
            poster={card.detail!.videoPoster}
            preload="none"
            muted={cardMuted}
            loop
            playsInline
            className="w-full block max-h-screen object-contain"
          />

          {/* Mute / Unmute */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              const v = cardVideoRef.current;
              if (!v) return;
              if (fadeRef.current) clearInterval(fadeRef.current);

              if (cardMuted) {
                // Unmuting — fade in
                if (firstUnmute.current) {
                  v.muted = false;
                  v.volume = 1;
                  firstUnmute.current = false;
                } else {
                  v.volume = 0;
                  v.muted = false;
                  const step = 1 / (5000 / 50);
                  fadeRef.current = setInterval(() => {
                    if (v.volume + step >= 1) {
                      v.volume = 1;
                      if (fadeRef.current) clearInterval(fadeRef.current);
                    } else {
                      v.volume += step;
                    }
                  }, 50);
                }
                setCardMuted(false);
              } else {
                // Muting — fade out
                const step = v.volume / (5000 / 50);
                fadeRef.current = setInterval(() => {
                  if (v.volume - step <= 0) {
                    v.volume = 0;
                    v.muted = true;
                    if (fadeRef.current) clearInterval(fadeRef.current);
                  } else {
                    v.volume -= step;
                  }
                }, 50);
                setCardMuted(true);
              }
            }}
            aria-label={cardMuted ? "Unmute video" : "Mute video"}
            className="absolute top-4 right-4 z-10 hidden md:flex h-8 w-8 items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 focus:outline-none"
            style={{
              background: "rgba(142,142,147,0.35)",
              backdropFilter: "blur(20px) saturate(180%)",
              WebkitBackdropFilter: "blur(20px) saturate(180%)",
              border: "1px solid rgba(255,255,255,0.12)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.2), inset 0 0.5px 0 rgba(255,255,255,0.12)",
            }}
          >
            {cardMuted ? (
              <VolumeX size={15} strokeWidth={2} className="text-white/70" />
            ) : (
              <Volume2 size={15} strokeWidth={2} className="text-white/90" />
            )}
          </button>

          <div className="absolute bottom-5 right-5 z-10">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setDetailOpen(true);
              }}
              className={`inline-flex items-center rounded-full px-3 py-1.5 md:px-5 md:py-2.5 font-sf-text text-[12px] md:text-[16px] font-semibold text-white tracking-tight transition-all duration-200 hover:scale-105 focus:outline-none`}
              style={{
                background: "rgba(0,0,0,0.32)",
                backdropFilter: "blur(40px) saturate(220%)",
                WebkitBackdropFilter: "blur(40px) saturate(220%)",
                border: "1px solid rgba(255,255,255,0.32)",
                boxShadow:
                  "0 4px 20px rgba(0,0,0,0.25), inset 0 0.5px 0 rgba(255,255,255,0.25)",
              }}
            >
              Learn about my capstone with
              <Image
                src="/Microsoft_Logo_1987.webp"
                alt="Microsoft"
                width={200}
                height={50}
                className="inline-block object-contain align-middle mx-px md:mx-0.5 w-[64px] md:w-[86px]"
              />
              ›
            </button>
          </div>
          </div>
        </motion.article>

        <AnimatePresence>
          {detailOpen && (
            <ProjectDetailModal
              title={card.title}
              subtitle={card.description}
              tag={card.tag}
              videoSrc={card.detail!.videoSrc}
              videoPoster={card.detail!.videoPoster}
              initialTime={cardVideoRef.current?.currentTime}
              overview={card.detail!.overview}
              bullets={card.bullets}
              comparisons={card.detail!.comparisons}
              onClose={() => {
                setDetailOpen(false);
                if (cardVideoRef.current) cardVideoRef.current.play();
              }}
            />
          )}
        </AnimatePresence>
      </>
    );
  }

  return (
    <>
      <motion.article
        variants={cardVariants}
        className={`
          bento-glow group relative flex flex-col justify-between
          rounded-3xl overflow-hidden
          ${card.colSpan ?? ""} ${card.rowSpan ?? ""} ${card.mobileOrder ?? ""}
          min-h-[180px]
          transition-all duration-300 ease-out
          hover:-translate-y-1
          ${hasDetail ? "cursor-pointer" : "cursor-default"}
        `}
        style={{
          background: cardBg,
          border: cardBorder,
          boxShadow: restShadow,
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.boxShadow = hoverShadow;
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.boxShadow = restShadow;
        }}
        onClick={hasDetail ? () => setDetailOpen(true) : undefined}
        role={hasDetail ? "button" : undefined}
        tabIndex={hasDetail ? 0 : undefined}
        onKeyDown={
          hasDetail
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setDetailOpen(true);
                }
              }
            : undefined
        }
        aria-label={card.title}
      >
        {/* Liquid glass overlay — all cards in dark mode; featured card in light */}
        {(isDark || card.isGlass) && (
          <div
            className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{
              backdropFilter: "blur(24px) saturate(180%)",
              WebkitBackdropFilter: "blur(24px) saturate(180%)",
              background: isDark
                ? "rgba(28,28,34,0.35)"
                : "rgba(255,255,255,0.38)",
              borderTop: isDark
                ? "1px solid rgba(255,255,255,0.06)"
                : "1px solid rgba(255,255,255,0.9)",
            }}
            aria-hidden="true"
          />
        )}

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full p-6 md:p-7">
          {/* Logo + Tag */}
          <div className="flex items-start justify-between mb-4">
            <div
              className="flex items-center justify-center h-9 w-9 rounded-xl"
              style={{ background: "rgba(255,255,255,0.6)", border: "1px solid rgba(255,255,255,0.8)" }}
              aria-hidden="true"
            >
              {card.logo === "apple" && (
                <Image
                  src="/500px-Apple_logo_black.svg.png"
                  alt="Apple"
                  width={16}
                  height={20}
                  className="object-contain"
                />
              )}
              {card.logo === "microsoft" && (
                <Image
                  src="/500px-Microsoft_logo.svg.png"
                  alt="Microsoft"
                  width={18}
                  height={18}
                  className="object-contain"
                />
              )}
            </div>
            <span className="font-sf-text text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.08em] text-[#424245] bento-tag">
              {card.tag}
            </span>
          </div>

          {/* Title */}
          <h3
            className={`
              font-sf-display font-semibold tracking-tight text-[#1d1d1f] mb-2
              ${card.isGlass ? "text-xl md:text-2xl" : "text-lg"}
            `}
          >
            {card.title}
          </h3>

          {/* Description */}
          <p
            className={`
              font-sf-text font-normal leading-relaxed text-[#3a3a3c] dark:text-[#a1a1a6]
              ${card.isGlass ? "text-[15px] md:text-[16px]" : "text-[14px]"}
            `}
          >
            {card.description}
          </p>
          {card.bullets && card.bullets.length > 0 && (
            <>
              <p className={`mt-4 mb-2 font-sf-text text-[11px] font-semibold uppercase tracking-[0.1em] ${card.id === "ux-apple" ? "text-[#1d1d1f] dark:text-[#86868b]" : "text-[#86868b]"}`}>
                What I Learned
              </p>
              <ul className={`space-y-1 font-sf-text text-[15px] md:text-[16px] font-normal leading-relaxed ${card.id === "ux-apple" ? "text-[#1d1d1f] dark:text-[#a1a1a6]" : "text-[#3a3a3c] dark:text-[#a1a1a6]"}`}>
                {card.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2">
                    <span aria-hidden="true" className={`select-none ${card.id === "ux-apple" ? "text-[#1d1d1f] dark:text-[#0071e3]" : "text-[#0071e3]"}`}>•</span>
                    <span>
                      <span className="font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">{b.label}</span>{" "}
                      {b.text}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}

          {/* Hero photo — single showcase filling remaining space */}
          {hasPhotos && (() => {
            const total = card.photos!.length;
            const remaining = total - 1;
            return (
              <div className="pt-6 -mb-2 md:-mb-4 flex flex-col gap-5">
                <button
                  onClick={() => setLightboxIndex(0)}
                  className="group/hero relative h-[240px] md:h-[300px] rounded-2xl overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
                  aria-label={`Open photo gallery (${total} photos)`}
                  style={{
                    boxShadow: "0 1px 3px rgba(0,0,0,0.08), 0 10px 30px rgba(0,0,0,0.08)",
                  }}
                >
                  <Image
                    src={card.photos![0]}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover/hero:scale-[1.03]"
                    sizes="(max-width: 768px) 90vw, 30vw"
                  />
                  {remaining > 0 && (
                    <div
                      className="absolute bottom-3 right-3 flex items-center rounded-full px-3 py-1.5"
                      style={{
                        background: "rgba(0,0,0,0.42)",
                        backdropFilter: "blur(20px) saturate(180%)",
                        WebkitBackdropFilter: "blur(20px) saturate(180%)",
                        border: "1px solid rgba(255,255,255,0.22)",
                      }}
                    >
                      <span className="font-sf-text text-[12px] font-semibold text-white tracking-tight">
                        +{remaining} photos
                      </span>
                    </div>
                  )}
                </button>

                {remaining > 0 && (
                  <div className="flex gap-2">
                    {card.photos!.slice(1).map((src, i) => (
                      <button
                        key={i}
                        onClick={() => setLightboxIndex(i + 1)}
                        className="relative flex-1 h-[48px] rounded-lg overflow-hidden focus:outline-none hover:opacity-80 transition-opacity"
                      >
                        <Image
                          src={src}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 25vw, 10vw"
                        />
                      </button>
                    ))}
                  </div>
                )}

              </div>
            );
          })()}

          {/* Hover arrow — shown on cards with detail modal */}
          {hasDetail && (
            <div className="mt-auto pt-4 flex items-center justify-end">
              <span
                className="flex items-center gap-1 font-sf-text text-[13px] font-medium text-[#0071e3] opacity-60 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                View more <ArrowRight size={13} strokeWidth={2} />
              </span>
            </div>
          )}
        </div>
      </motion.article>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <PhotoLightbox
            photos={card.photos!}
            captions={card.captions}
            initialIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>

      {/* Project detail modal */}
      <AnimatePresence>
        {detailOpen && hasDetail && (
          <ProjectDetailModal
            title={card.title}
            subtitle={card.description}
            tag={card.tag}
            videoSrc={card.detail!.videoSrc}
            videoPoster={card.detail!.videoPoster}
            overview={card.detail!.overview}
            bullets={card.bullets}
            comparisons={card.detail!.comparisons}
            onClose={() => setDetailOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

export default function BentoGrid() {
  return (
    <section
      id="work"
      className="mx-auto max-w-6xl px-6 py-[80px] md:py-[140px]"
      aria-label="Featured work"
    >
      {/* Section header — also the nav's snap anchor for this section */}
      <motion.div
        data-snap-anchor
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        className="mb-9 md:mb-12"
      >
        <p className="mb-3 font-sf-text text-[12px] font-semibold uppercase tracking-[0.12em] text-[#aeaeb2]">
          Featured Work
        </p>
        <h2 className="font-sf-display font-bold tracking-tight text-[#1d1d1f] text-4xl md:text-5xl leading-[1.08]">
          Things I&apos;ve built
          <br />
          <span className="text-[#aeaeb2]">and what I&apos;m most proud of.</span>
        </h2>
      </motion.div>

      {/* Bento grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="grid grid-cols-1 gap-3 md:grid-cols-3 md:grid-rows-[auto_auto_auto] auto-rows-[minmax(180px,auto)]"
      >
        {cards.map((card) => (
          <BentoCard key={card.id} card={card} />
        ))}
      </motion.div>
    </section>
  );
}
