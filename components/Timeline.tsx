"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { useDarkMode } from "./useDarkMode";

interface TimelineEntry {
  company: string;
  role: string;
  subtitle?: string;
  dates: string;
  location: string;
  summary: string;
  current?: boolean;
  logo?: "apple" | "microsoft" | "uci" | "gcc";
}

const entries: TimelineEntry[] = [
  {
    company: "Apple",
    role: "Technical Expert",
    dates: "Feb 2026 – Present",
    location: "Costa Mesa, CA",
    summary: "Certified Apple technician performing device repairs.",
    current: true,
    logo: "apple",
  },
  {
    company: "Microsoft / UCI",
    role: "UX Engineer (Capstone)",
    dates: "Jan 2026 – Present",
    location: "Irvine, CA",
    summary: "Senior-year capstone project in partnership with Microsoft.",
    logo: "microsoft",
  },
  {
    company: "Informatics, B.S.",
    role: "UC Irvine - School of ICS",
    dates: "Sep 2022 – Jun 2026",
    location: "Irvine, CA",
    summary: "Achieved honor roll as a transfer student with a focus on HCI.\nMember of the Armenian Student Association.",
    logo: "uci",
  },
  {
    company: "Apple",
    role: "UX Designer Career Experience",
    dates: "Jun 2025 – Nov 2025",
    location: "Cupertino, CA",
    summary: "Delivered production-ready UX/UI solutions for Apple's Supply Chain.",
    logo: "apple",
  },
  {
    company: "Apple",
    role: "Technical Specialist",
    dates: "Apr 2024 – Feb 2026",
    location: "Newport Beach, CA",
    summary: "Device diagnostics and troubleshooting across iPhone, iPad, Apple Watch, Apple Vision Pro, and AirPods.",
    logo: "apple",
  },
  {
    company: "Apple",
    role: "WWDC 2024 Event Support",
    dates: "Jun 2024",
    location: "Cupertino, CA",
    summary: "Selected from retail to serve as first point of contact for 2,000+ developers and executives at Apple Park.",
    logo: "apple",
  },
  {
    company: "Apple",
    role: "Specialist",
    dates: "Sep 2021 – Apr 2024",
    location: "Glendale, CA",
    summary: "Began in sales, achieving 40+ NPS promoters quarterly.",
    logo: "apple",
  },
  {
    company: "#throwbackthursday",
    role: "Glendale CC",
    dates: "Sep 2021 – Jun 2024",
    location: "Glendale, CA",
    summary: "We were a little lost, but thats how every great journey begins.",
    logo: "gcc",
  },
];

const EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  show: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.08, duration: 0.55, ease: EASE },
  }),
};

export default function Timeline() {
  const { dark } = useDarkMode();
  return (
    <section
      id="experience"
      className="mx-auto max-w-3xl px-6 py-[80px] md:pt-[140px] md:pb-[160px]"
      aria-label="Work experience timeline"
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
          Experience
        </p>
        <h2 className="font-sf-display font-bold tracking-tight text-[#1d1d1f] text-4xl md:text-5xl leading-[1.08]">
          Where I&apos;ve been.
          <br />
          <span className="text-[#aeaeb2]">Phew... time sure flies.</span>
        </h2>
      </motion.div>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-[#e8e8ed]" aria-hidden="true" />

        <div className="space-y-4 pl-8">
          {entries.map((entry, i) => (
            <motion.article
              key={`${entry.company}-${entry.role}-${i}`}
              custom={i}
              variants={itemVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="relative"
            >
              {/* Timeline dot */}
              <div
                className={`
                  absolute -left-[38px] top-5 h-3 w-3 rounded-full border-2
                  ${entry.current
                    ? "bg-[#0071e3] border-[#0071e3]"
                    : "bg-white border-[#d2d2d7]"
                  }
                `}
                aria-hidden="true"
              />

              {/* Card */}
              <div
                className="relative rounded-2xl p-5 pr-12 md:pr-20 bg-white border border-[#e8e8ed] transition-all duration-200 hover:-translate-y-0.5 min-w-0"
                style={{ boxShadow: "0 1px 8px rgba(0,0,0,0.04)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 8px 32px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 1px 8px rgba(0,0,0,0.04)";
                }}
              >
                {entry.current && (
                  <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-sf-text font-semibold bg-[#f0f7ff] text-[#0071e3] border border-[#cce3ff] dark:bg-[#0071e3]/15 dark:text-[#7ab8ff] dark:border-[#0071e3]/40">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0071e3] dark:bg-[#7ab8ff] animate-pulse" aria-hidden="true" />
                    Current
                  </span>
                )}
                <div className="mb-1.5 min-w-0">
                  <div className="font-sf-display font-semibold text-[17px] text-[#1d1d1f] tracking-tight leading-snug">
                    {entry.role}
                  </div>
                  {entry.subtitle && (
                    <div className="font-sf-text text-[14px] text-[#86868b] leading-snug">
                      {entry.subtitle}
                    </div>
                  )}
                  <div className="font-sf-text text-[15px] text-[#6e6e73] leading-snug">
                    {entry.company}
                  </div>
                </div>

                <div className="flex flex-nowrap md:flex-wrap items-center gap-x-2 md:gap-x-3 gap-y-1 mb-2 min-w-0">
                  <span className="font-sf-text text-[13px] font-medium text-[#0071e3]">
                    {entry.dates}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-[#d2d2d7]" aria-hidden="true" />
                  <span className={`flex items-center gap-1 font-sf-text ${entry.location.includes("Newport Beach") ? "text-[11px] md:text-[13px]" : "text-[13px]"} text-[#aeaeb2] whitespace-nowrap`}>
                    <MapPin size={11} strokeWidth={1.5} aria-hidden="true" />
                    {entry.location}
                  </span>
                </div>

                <p className="font-sf-text text-[15px] leading-relaxed text-[#6e6e73] whitespace-pre-line">
                  {entry.summary}
                </p>

                {entry.logo === "apple" && (
                  <span
                    className={`absolute right-5 bottom-5 transition-opacity duration-200 ${entry.current ? "opacity-100" : "opacity-30"}`}
                    aria-hidden="true"
                  >
                    <Image
                      src={dark ? "/500px-Apple_logo_white.svg.png" : "/500px-Apple_logo_black.svg.png"}
                      alt=""
                      width={18}
                      height={22}
                      className="object-contain"
                    />
                  </span>
                )}
                {entry.logo === "microsoft" && (
                  <span className="absolute right-5 bottom-5" aria-hidden="true">
                    <Image
                      src="/microdark.webp"
                      alt=""
                      width={22}
                      height={22}
                      className={`object-contain ${dark ? "" : "contrast-[1.4] drop-shadow-[0_0_1px_rgba(0,0,0,0.3)]"}`}
                    />
                  </span>
                )}
                {entry.logo === "uci" && (
                  <span className="absolute right-5 bottom-5" aria-hidden="true">
                    <Image
                      src="/uci.png"
                      alt=""
                      width={22}
                      height={22}
                      className="object-contain"
                    />
                  </span>
                )}
                {entry.logo === "gcc" && (
                  <span className="absolute right-5 bottom-5" aria-hidden="true">
                    <Image
                      src="/GCC_logo.jpg"
                      alt=""
                      width={22}
                      height={22}
                      className="object-contain rounded-sm"
                    />
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
