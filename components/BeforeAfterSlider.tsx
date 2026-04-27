"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
  caption?: string;
}

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = "Wireframe",
  afterLabel = "Final",
  caption,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [beforeLoaded, setBeforeLoaded] = useState(false);
  const [afterLoaded, setAfterLoaded] = useState(false);
  const bothLoaded = beforeLoaded && afterLoaded;
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(0, Math.min(100, pct)));
  }, []);

  useEffect(() => {
    if (!dragging) return;
    let rafId = 0;
    const onMove = (e: MouseEvent | TouchEvent) => {
      if ("touches" in e) e.preventDefault();
      const clientX =
        "touches" in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => updateFromClientX(clientX));
    };
    const onUp = () => setDragging(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchmove", onMove, { passive: false });
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onUp);
    };
  }, [dragging, updateFromClientX]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPosition((p) => Math.max(0, p - 2));
    if (e.key === "ArrowRight") setPosition((p) => Math.min(100, p + 2));
  };

  return (
    <figure className="w-full">
      <div
        ref={containerRef}
        className="group relative w-full overflow-hidden rounded-2xl select-none cursor-default"
        style={{
          boxShadow:
            "0 1px 3px rgba(0,0,0,0.08), 0 12px 32px rgba(0,0,0,0.10)",
          border: "1px solid rgba(0,0,0,0.06)",
        }}
        onMouseDown={(e) => {
          setDragging(true);
          updateFromClientX(e.clientX);
        }}
        onTouchStart={(e) => {
          setDragging(true);
          updateFromClientX(e.touches[0].clientX);
        }}
      >
        {/* After (base layer) */}
        <Image
          src={afterSrc}
          alt={afterLabel}
          width={1600}
          height={1000}
          className="w-full h-auto block pointer-events-none transition-opacity duration-200"
          style={{ opacity: bothLoaded ? 1 : 0 }}
          sizes="(max-width: 768px) 90vw, 60vw"
          draggable={false}
          loading="eager"
          onLoad={() => setAfterLoaded(true)}
        />
        <span className="absolute bottom-3 md:bottom-auto md:top-3 right-3 z-10 rounded-full px-2.5 py-1 font-sf-text text-[11px] font-semibold uppercase tracking-[0.08em] text-white"
          style={{
            background: "rgba(142,142,147,0.35)",
            backdropFilter: "blur(40px) saturate(200%)",
            WebkitBackdropFilter: "blur(40px) saturate(200%)",
            border: "1px solid rgba(255,255,255,0.2)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.2), inset 0 0.5px 0 rgba(255,255,255,0.15)",
          }}
        >
          {afterLabel}
        </span>

        {/* Before (clipped layer) */}
        <div
          className="absolute inset-0 z-20"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeSrc}
            alt={beforeLabel}
            width={1600}
            height={1000}
            className="w-full h-auto block pointer-events-none transition-opacity duration-200"
            style={{ opacity: bothLoaded ? 1 : 0 }}
            sizes="(max-width: 768px) 90vw, 60vw"
            draggable={false}
            loading="eager"
            onLoad={() => setBeforeLoaded(true)}
          />
          <span className="absolute bottom-3 md:bottom-auto md:top-3 left-3 z-20 rounded-full px-2.5 py-1 font-sf-text text-[11px] font-semibold uppercase tracking-[0.08em] text-white"
            style={{
              background: "rgba(0,0,0,0.5)",
              backdropFilter: "blur(14px) saturate(180%)",
              WebkitBackdropFilter: "blur(14px) saturate(180%)",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            {beforeLabel}
          </span>
        </div>

        {/* Divider — frosted glass line */}
        <div
          className="absolute inset-y-0 z-30 w-[2px] pointer-events-none transition-opacity duration-200"
          style={{
            left: `${position}%`,
            background: "rgba(255,255,255,0.5)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            boxShadow: "0 0 12px rgba(255,255,255,0.3), 0 0 0 0.5px rgba(255,255,255,0.6)",
            opacity: bothLoaded ? 1 : 0,
          }}
        />
        {/* Handle — liquid glass pill */}
        <button
          type="button"
          role="slider"
          aria-label="Before/after comparison"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseDown={(e) => {
            e.stopPropagation();
            setDragging(true);
          }}
          onTouchStart={(e) => {
            e.stopPropagation();
            setDragging(true);
          }}
          className="absolute top-1/2 z-40 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full cursor-ew-resize focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] transition-opacity duration-200"
          style={{
            left: `${position}%`,
            background: "rgba(142,142,147,0.35)",
            backdropFilter: "blur(40px) saturate(200%)",
            WebkitBackdropFilter: "blur(40px) saturate(200%)",
            border: "1px solid rgba(255,255,255,0.25)",
            boxShadow: "0 4px 16px rgba(0,0,0,0.25), inset 0 0.5px 0 rgba(255,255,255,0.3), inset 0 -0.5px 0 rgba(0,0,0,0.08)",
            opacity: bothLoaded ? 1 : 0,
          }}
        >
          <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
            <path
              d="M5 2L1 7L5 12M13 2L17 7L13 12"
              stroke="rgba(0,0,0,0.85)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      {caption && (
        <figcaption className="mt-3 font-sf-text text-[13px] text-[#86868b] text-center">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
