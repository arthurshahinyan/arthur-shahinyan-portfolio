"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { X, Volume2, VolumeX } from "lucide-react";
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
  initialTime?: number;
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
  initialTime,
  overview,
  bullets = [],
  comparisons = [],
  onClose,
}: ProjectDetailModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isScrubbing, setIsScrubbing] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  useEffect(() => {
    if (videoRef.current && initialTime != null) {
      videoRef.current.currentTime = initialTime;
    }
  }, [initialTime]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => {
      if (!isScrubbing && v.duration) {
        setProgress(v.currentTime / v.duration);
      }
    };
    v.addEventListener("timeupdate", onTime);
    return () => v.removeEventListener("timeupdate", onTime);
  }, [isScrubbing]);

  const scrub = (clientX: number) => {
    const bar = timelineRef.current;
    const v = videoRef.current;
    if (!bar || !v || !v.duration) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    v.currentTime = ratio * v.duration;
    setProgress(ratio);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    setIsScrubbing(true);
    scrub(e.clientX);
    const onMove = (ev: PointerEvent) => scrub(ev.clientX);
    const onUp = () => {
      setIsScrubbing(false);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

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
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <motion.div
        initial={{ y: 40, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative my-8 w-full max-w-4xl overflow-hidden rounded-3xl bg-[#f5f5f7] dark:bg-[#1c1c1e]"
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
          <h2 className="font-sf-display text-3xl md:text-4xl font-bold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7] leading-[1.08]">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 font-sf-text text-[17px] leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6] max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>

        {/* Video */}
        {videoSrc && (
          <div className="px-8 md:px-12">
            <div
              className="group/video relative w-full overflow-hidden rounded-2xl"
              style={{
                boxShadow:
                  "0 1px 3px rgba(0,0,0,0.08), 0 16px 40px rgba(0,0,0,0.14)",
              }}
            >
              <video
                ref={videoRef}
                src={videoSrc}
                poster={videoPoster}
                autoPlay
                muted={muted}
                loop
                playsInline
                className="w-full object-cover rounded-2xl"
              />
              <button
                onClick={() => {
                  setMuted((m) => {
                    if (videoRef.current) videoRef.current.muted = !m;
                    return !m;
                  });
                }}
                aria-label={muted ? "Unmute video" : "Mute video"}
                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full transition-all duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                style={{
                  background: "rgba(0,0,0,0.5)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,0.15)",
                }}
              >
                {muted ? (
                  <VolumeX size={15} strokeWidth={2} className="text-white/80" />
                ) : (
                  <Volume2 size={15} strokeWidth={2} className="text-white" />
                )}
              </button>

              {/* visionOS-inspired timeline */}
              <div
                ref={timelineRef}
                onPointerDown={onPointerDown}
                className="group/tl absolute bottom-[5%] left-1/2 -translate-x-1/2 z-10 w-[85%] max-w-lg cursor-pointer select-none touch-none py-3 opacity-0 group-hover/video:opacity-100 transition-opacity duration-300"
              >
                {/* Track — liquid glass, grows on hover */}
                <div
                  className="relative h-[5px] hover:h-[9px] rounded-full transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                  style={{
                    background: "rgba(255,255,255,0.18)",
                    backdropFilter: "blur(30px) saturate(200%)",
                    WebkitBackdropFilter: "blur(30px) saturate(200%)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.4), 0 4px 16px rgba(0,0,0,0.25), inset 0 0.5px 0 rgba(255,255,255,0.2)",
                  }}
                >
                  {/* Progress fill */}
                  <div
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{
                      width: `${progress * 100}%`,
                      background: "rgba(255,255,255,0.95)",
                      boxShadow: "0 0 10px rgba(255,255,255,0.4), 0 0 4px rgba(255,255,255,0.6)",
                      transition: isScrubbing ? "none" : "width 0.15s linear",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Overview */}
        {overview && (
          <div className="px-8 md:px-12 pt-10">
            <h3 className="mb-3 font-sf-text text-[12px] font-semibold uppercase tracking-[0.12em] text-[#86868b]">
              Overview
            </h3>
            <p className="font-sf-text text-[17px] leading-relaxed text-[#3a3a3c] dark:text-[#a1a1a6] max-w-2xl">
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
                  className="flex gap-3 font-sf-text text-[17px] leading-relaxed text-[#3a3a3c] dark:text-[#a1a1a6]"
                >
                  <span aria-hidden="true" className="select-none text-[#0071e3]">
                    •
                  </span>
                  <span>
                    <span className="font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">{b.label}</span>{" "}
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
