"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import BeforeAfterSlider from "./BeforeAfterSlider";

interface Comparison {
  beforeSrc: string;
  afterSrc: string;
  caption?: string;
  beforeLabel?: string;
  afterLabel?: string;
}

interface ProjectDetailModalProps {
  title: string;
  subtitle?: string;
  tag?: string;
  videoSrc?: string;
  videoPoster?: string;
  overview?: string;
  bullets?: { label: string; text: string }[];
  comparisons?: Comparison[];
  onClose: () => void;
}

export default function ProjectDetailModal({
  title,
  subtitle,
  tag,
  videoSrc,
  videoPoster,
  overview,
  bullets = [],
  comparisons = [],
  onClose,
}: ProjectDetailModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto"
      style={{
        background: "rgba(20, 20, 22, 0.55)",
        backdropFilter: "blur(24px) saturate(160%)",
        WebkitBackdropFilter: "blur(24px) saturate(160%)",
      }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <motion.div
        initial={{ y: 40, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative my-8 w-full max-w-4xl overflow-hidden rounded-3xl bg-[#f5f5f7]"
        style={{
          boxShadow:
            "0 32px 96px rgba(0,0,0,0.32), 0 12px 32px rgba(0,0,0,0.18)",
          border: "1px solid rgba(0,0,0,0.06)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="modal-close absolute top-5 left-5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-white/80 shadow-[0_2px_8px_rgba(0,0,0,0.12)] backdrop-blur hover:bg-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] dark:border-white/15 dark:bg-[#1c1c1e]/85 dark:hover:bg-[#2c2c2e] dark:shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
        >
          <X size={16} strokeWidth={2.2} className="text-[#1d1d1f] dark:text-white" />
        </button>

        {/* Header */}
        <div className="px-8 pt-[70px] pb-8 md:px-12 md:pt-[86px] md:pb-10">
          {tag && (
            <p className="mb-3 font-sf-text text-[12px] font-semibold uppercase tracking-[0.12em] text-[#86868b]">
              {tag}
            </p>
          )}
          <h2 className="font-sf-display text-3xl md:text-4xl font-bold tracking-tight text-[#1d1d1f] leading-[1.08]">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 font-sf-text text-[17px] leading-relaxed text-[#6e6e73] max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>

        {/* Video */}
        {videoSrc && (
          <div className="px-8 md:px-12">
            <div
              className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black"
              style={{
                boxShadow:
                  "0 1px 3px rgba(0,0,0,0.08), 0 16px 40px rgba(0,0,0,0.14)",
              }}
            >
              <video
                src={videoSrc}
                poster={videoPoster}
                controls
                playsInline
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 font-sf-text text-[13px] text-[#86868b] text-center">
              Product demo walkthrough
            </p>
          </div>
        )}

        {/* Overview */}
        {overview && (
          <div className="px-8 md:px-12 pt-10">
            <h3 className="mb-3 font-sf-text text-[12px] font-semibold uppercase tracking-[0.12em] text-[#86868b]">
              Overview
            </h3>
            <p className="font-sf-text text-[17px] leading-relaxed text-[#3a3a3c] max-w-2xl">
              {overview}
            </p>
          </div>
        )}

        {/* Key takeaways */}
        {bullets.length > 0 && (
          <div className="px-8 md:px-12 pt-10">
            <h3 className="mb-4 font-sf-text text-[12px] font-semibold uppercase tracking-[0.12em] text-[#86868b]">
              Key takeaways
            </h3>
            <ul className="space-y-3 max-w-2xl">
              {bullets.map((b, i) => (
                <li
                  key={i}
                  className="flex gap-3 font-sf-text text-[17px] leading-relaxed text-[#3a3a3c]"
                >
                  <span aria-hidden="true" className="select-none text-[#0071e3]">
                    •
                  </span>
                  <span>
                    <span className="font-semibold text-[#1d1d1f]">{b.label}</span>{" "}
                    {b.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Before/after comparisons */}
        {comparisons.length > 0 && (
          <div className="px-8 md:px-12 pt-10 pb-14">
            <h3 className="mb-6 font-sf-text text-[12px] font-semibold uppercase tracking-[0.12em] text-[#86868b]">
              Wireframe → Final
            </h3>
            <div className="space-y-8">
              {comparisons.map((c, i) => (
                <BeforeAfterSlider
                  key={i}
                  beforeSrc={c.beforeSrc}
                  afterSrc={c.afterSrc}
                  beforeLabel={c.beforeLabel}
                  afterLabel={c.afterLabel}
                  caption={c.caption}
                />
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
