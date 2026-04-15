"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import PhotoLightbox from "./PhotoLightbox";
import ProjectDetailModal from "./ProjectDetailModal";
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
      { label: "Generative AI.", text: "Designed AI features to reduce decision fatigue and increase efficiency. On the developer side, I transformed my static Sketch mockups clickable, interactive prototypes using Gemini." },
      { label: "Mentorship.", text: "Led a call of designers, engineers, and managers through my generative AI workflow and did a final presentation on my biggest learnings." },
      { label: "Brand identity.", text: "I also designed multiple logos and a full visual identity for a brand new product." },
    ],
    logo: "apple",
    colSpan: "md:col-start-1 md:col-span-2",
    rowSpan: "md:row-start-3 md:row-span-1",
    mobileOrder: "order-2 md:order-none",
    bg: "linear-gradient(135deg, #dde6f6 0%, #cdd8f4 100%)",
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
    photos: ["/wwdc-1.jpg", "/wwdc-2.jpg", "/wwdc-3.jpg", "/wwdc-4.jpg", "/wwdc-5.jpg", "/wwdc-6.jpg", "/wwdc-7.jpg", "/wwdc-8.jpg"],
    captions: ["", "", "", "", "", "", "", ""],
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
      "Designing Microportal, a centralized platform that streamlines how universities and Microsoft teams connect, replacing manual email-based coordination with a project matchmaking hub.",
    bullets: [
      { label: "High-fidelity design.", text: "Transforming low-fidelity wireframes from the Purdue UX team into production-ready mockups, refining typography, color, spacing, and layout while restructuring user flows to align with Microsoft's Fluent Design System." },
      { label: "AI-assisted prototyping.", text: "Rapidly iterating from concept to interactive prototypes using AI-assisted workflows, building front-end implementations that translate design decisions into functional UI." },
      { label: "Cross-team collaboration.", text: "Collaborating with Microsoft partners throughout the project lifecycle, incorporating feedback and preparing an elevator pitch for presentation at an Irvine expo." },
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
      videoSrc: "https://cdn.pixabay.com/video/2024/03/15/204306-923909579_tiny.mp4",
      overview:
        "Microportal is a university-industry collaboration hub that replaces ad-hoc email threads with structured project matchmaking. This walkthrough highlights the core flows, the design system decisions, and how the prototype translated directly into a working Next.js implementation.",
      comparisons: [
        {
          beforeSrc: "/wwdc-1.jpg",
          afterSrc: "/wwdc-2.jpg",
          caption: "Landing page — wireframe to production",
        },
        {
          beforeSrc: "/wwdc-3.jpg",
          afterSrc: "/wwdc-4.jpg",
          caption: "Project matchmaking dashboard",
        },
        {
          beforeSrc: "/wwdc-5.jpg",
          afterSrc: "/wwdc-6.jpg",
          caption: "Proposal submission flow",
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
  const { dark: isDark } = useDarkMode();
  const hasPhotos = card.photos && card.photos.length > 0;
  const hasDetail = !!card.detail;
  const hasInlineVideo = hasDetail && !!card.detail?.videoSrc;

  const cardBg = isDark ? card.bgDark : card.bg;
  const cardBorder = isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(0,0,0,0.07)";
  const restShadow = isDark
    ? "0 2px 16px rgba(0,0,0,0.45), 0 1px 4px rgba(0,0,0,0.3)"
    : "0 2px 16px rgba(0,0,0,0.05), 0 1px 4px rgba(0,0,0,0.04)";
  const hoverShadow = isDark
    ? restShadow
    : "0 16px 48px rgba(0,0,0,0.09), 0 4px 12px rgba(0,0,0,0.05)";

  if (hasInlineVideo) {
    return (
      <>
        <motion.article
          variants={cardVariants}
          className={`
            bento-glow group relative rounded-3xl overflow-hidden cursor-pointer
            ${card.colSpan ?? ""} ${card.rowSpan ?? ""} ${card.mobileOrder ?? ""}
            min-h-[420px]
            transition-all duration-300 ease-out
            hover:-translate-y-1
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
          onClick={() => setDetailOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setDetailOpen(true);
            }
          }}
          aria-label={card.title}
        >
          <video
            src={card.detail!.videoSrc}
            poster={card.detail!.videoPoster}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(0,0,0,0.35) 100%)",
            }}
            aria-hidden="true"
          />

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setDetailOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 font-sf-text text-[14px] font-semibold text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              style={{
                background: "rgba(255,255,255,0.14)",
                border: "1px solid rgba(255,255,255,0.28)",
                backdropFilter: "blur(20px) saturate(180%)",
                WebkitBackdropFilter: "blur(20px) saturate(180%)",
                boxShadow:
                  "0 8px 24px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.25)",
              }}
            >
              Learn More <ArrowRight size={14} strokeWidth={2.4} />
            </button>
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
              <p className="mt-4 mb-2 font-sf-text text-[11px] font-semibold uppercase tracking-[0.1em] text-[#86868b]">
                Key takeaways
              </p>
              <ul className="space-y-1 font-sf-text text-[15px] md:text-[16px] font-normal leading-relaxed text-[#3a3a3c] dark:text-[#a1a1a6]">
                {card.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2">
                    <span aria-hidden="true" className="select-none text-[#0071e3]">•</span>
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
              <div className="flex-1 pt-4 flex flex-col min-h-0">
                <button
                  onClick={() => setLightboxIndex(0)}
                  className="group/hero relative flex-1 min-h-0 rounded-2xl overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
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
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        className="mb-12"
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
