"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { X, Volume2, VolumeX, Maximize, Minimize } from "lucide-react";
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
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  overview,
  bullets = [],
  comparisons = [],
  onClose,
}: ProjectDetailModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hoverProgress, setHoverProgress] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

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
        className="relative my-8 w-full max-w-4xl rounded-3xl bg-[#f5f5f7] dark:bg-[#1c1c1e]"
        style={{
          boxShadow:
            "0 32px 96px rgba(0,0,0,0.32), 0 12px 32px rgba(0,0,0,0.18)",
          border: "1px solid rgba(0,0,0,0.06)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button — sticky within scrolling modal */}
        <div className="sticky top-0 z-[60] pointer-events-none" style={{ height: 0 }}>
          <button
            onClick={onClose}
            aria-label="Close"
            className="pointer-events-auto modal-close absolute top-5 left-5 flex h-9 w-9 items-center justify-center rounded-full transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
            style={{
              background: "rgba(60,60,67,0.4)",
              backdropFilter: "blur(20px) saturate(180%)",
              WebkitBackdropFilter: "blur(20px) saturate(180%)",
              border: "1px solid rgba(255,255,255,0.18)",
              boxShadow: "0 2px 12px rgba(0,0,0,0.2), inset 0 0.5px 0 rgba(255,255,255,0.2), inset 0 -0.5px 0 rgba(0,0,0,0.05)",
            }}
          >
            <X size={16} strokeWidth={2.2} className="text-white/90" />
          </button>
        </div>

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
              ref={videoContainerRef}
              className="group/video relative w-full overflow-hidden rounded-2xl flex items-center justify-center bg-black"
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
                onClick={() => {
                  // Disable pause on mobile (non-fullscreen)
                  if (window.innerWidth < 768 && !isFullscreen) return;
                  const v = videoRef.current;
                  if (!v) return;
                  if (v.paused) { v.play(); setPaused(false); }
                  else { v.pause(); setPaused(true); }
                }}
                className="w-full object-contain rounded-2xl max-h-screen cursor-pointer md:cursor-pointer"
              />
              {/* Pause indicator — Apple style (hidden on mobile unless fullscreen) */}
              {paused && (
                <div className="absolute inset-0 hidden md:flex items-center justify-center pointer-events-none z-10">
                  <svg width="72" height="72" viewBox="0 0 72 72" fill="none" style={{ filter: "drop-shadow(0 2px 12px rgba(0,0,0,0.4))" }}>
                    <path d="M26 16L58 36L26 56V16Z" fill="white" fillOpacity="0.9" />
                  </svg>
                </div>
              )}

              {/* Mute */}
              <button
                onClick={() => {
                  setMuted((m) => {
                    if (videoRef.current) videoRef.current.muted = !m;
                    return !m;
                  });
                }}
                aria-label={muted ? "Unmute video" : "Mute video"}
                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full opacity-0 group-hover/video:opacity-100 transition-all duration-300 hover:scale-110 focus:outline-none"
                style={{
                  background: "rgba(142,142,147,0.35)",
                  backdropFilter: "blur(20px) saturate(180%)",
                  WebkitBackdropFilter: "blur(20px) saturate(180%)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.2), inset 0 0.5px 0 rgba(255,255,255,0.12)",
                }}
              >
                {muted ? (
                  <VolumeX size={15} strokeWidth={2} className="text-white/70" />
                ) : (
                  <Volume2 size={15} strokeWidth={2} className="text-white/90" />
                )}
              </button>

              {/* Fullscreen */}
              <button
                onClick={() => {
                  if (isFullscreen) {
                    document.exitFullscreen?.();
                  } else {
                    const v = videoRef.current;
                    const container = videoContainerRef.current;
                    // iOS Safari doesn't support requestFullscreen on divs — use video element
                    if (v && typeof (v as HTMLVideoElement & { webkitEnterFullscreen?: () => void }).webkitEnterFullscreen === "function") {
                      (v as HTMLVideoElement & { webkitEnterFullscreen: () => void }).webkitEnterFullscreen();
                    } else {
                      container?.requestFullscreen?.();
                    }
                  }
                }}
                aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
                className="absolute top-3 left-3 z-10 flex h-8 w-8 items-center justify-center rounded-full opacity-100 md:opacity-0 md:group-hover/video:opacity-100 transition-all duration-300 hover:scale-110 focus:outline-none"
                style={{
                  background: "rgba(142,142,147,0.35)",
                  backdropFilter: "blur(20px) saturate(180%)",
                  WebkitBackdropFilter: "blur(20px) saturate(180%)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.2), inset 0 0.5px 0 rgba(255,255,255,0.12)",
                }}
              >
                {isFullscreen ? (
                  <Minimize size={14} strokeWidth={2} className="text-black" />
                ) : (
                  <Maximize size={14} strokeWidth={2} className="text-black" />
                )}
              </button>

              {/* Timeline — Apple-style scrubber */}
              <div
                ref={timelineRef}
                onPointerDown={onPointerDown}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 w-[92%] cursor-pointer select-none touch-none opacity-0 group-hover/video:opacity-100 transition-opacity duration-300"
              >
                {/* Frosted pill container */}
                <div
                  className="relative rounded-full px-3 py-2.5 flex items-center transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    background: "rgba(142,142,147,0.35)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.2), inset 0 0.5px 0 rgba(255,255,255,0.12)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(142,142,147,0.5)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 0 16px rgba(255,255,255,0.15), 0 2px 8px rgba(0,0,0,0.3), inset 0 0.5px 0 rgba(255,255,255,0.18)";
                    (e.currentTarget as HTMLElement).style.border = "1px solid rgba(255,255,255,0.22)";
                  }}
                  onMouseMove={(e) => {
                    const track = trackRef.current;
                    if (!track) return;
                    const rect = track.getBoundingClientRect();
                    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                    setHoverProgress((prev) => {
                      if (prev === null) return ratio;
                      return prev + (ratio - prev) * 0.3;
                    });
                  }}
                  onMouseLeave={(e) => {
                    setHoverProgress(null);
                    (e.currentTarget as HTMLElement).style.background = "rgba(142,142,147,0.35)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 1px 4px rgba(0,0,0,0.2), inset 0 0.5px 0 rgba(255,255,255,0.12)";
                    (e.currentTarget as HTMLElement).style.border = "1px solid rgba(255,255,255,0.12)";
                  }}
                >
                  {/* Track */}
                  <div
                    ref={trackRef}
                    className="relative w-full h-[3px] rounded-full bg-white/20"
                  >
                    {/* Hover preview glow — lightsaber effect */}
                    {hoverProgress !== null && hoverProgress > progress && (
                      <div
                        className="absolute inset-y-0 rounded-full pointer-events-none"
                        style={{
                          left: `${progress * 100}%`,
                          width: `${(hoverProgress - progress) * 100}%`,
                          background: "linear-gradient(90deg, rgba(255,255,255,0.3), rgba(255,255,255,0.6))",
                          boxShadow: "0 0 8px rgba(255,255,255,0.4), 0 0 16px rgba(255,255,255,0.2)",
                          transition: "width 0.15s cubic-bezier(0.22,1,0.36,1), left 0.15s cubic-bezier(0.22,1,0.36,1)",
                        }}
                      />
                    )}
                    {/* Filled */}
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-white/90"
                      style={{
                        width: `${progress * 100}%`,
                        transition: isScrubbing ? "none" : "width 0.1s linear",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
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
