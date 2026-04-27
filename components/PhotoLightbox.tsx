"use client";

import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Search, Minimize2 } from "lucide-react";

const glassBtn: React.CSSProperties = {
  background: "rgba(142,142,147,0.35)",
  backdropFilter: "blur(20px) saturate(180%)",
  WebkitBackdropFilter: "blur(20px) saturate(180%)",
  border: "1px solid rgba(255,255,255,0.2)",
  borderRadius: "9999px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.25), inset 0 0.5px 0 rgba(255,255,255,0.2), inset 0 -0.5px 0 rgba(0,0,0,0.08)",
};

interface PhotoLightboxProps {
  photos: string[];
  captions?: string[];
  initialIndex: number;
  onClose: () => void;
}

const MAG_RADIUS_DESKTOP = 260;
const MAG_RADIUS_MOBILE = 160;
// Reference desktop image width used to scale dx/dy offsets proportionally
const REF_WIDTH = 800;
const MAG_FACTOR = 4.2;
const MAG_FREEZE_MS = 2_000;
// Lens is suppressed whenever the cursor comes within this many px of any
// control button (X, magnifier toggle, prev, next). Some photos get a
// tighter safe radius so the lens can reach more of the frame.
const CONTROL_SAFE_RADIUS_DEFAULT = 200;
const CONTROL_SAFE_RADIUS_BY_INDEX: Record<number, number> = {
  1: 110, // second picture — smaller safe area
};

// Only these image indices get a magnifier button. x/y are the default
// lens position (normalized 0-1); dx/dy are pixel offsets applied on top.
const MAG_DEFAULT_POS_BY_INDEX: Record<
  number,
  { x: number; y: number; dx: number; dy: number }
> = {
  0: { x: 0.5, y: 0.38, dx: 50, dy: 0 },
  1: { x: 0.5, y: 0.42, dx: 135, dy: -145 },
  3: { x: 0.5, y: 0.5, dx: 0, dy: -10 },
};

// Button centers in image-local coords. Buttons are 36×36 (h-9 w-9).
// X: top-3 left-3 → center (30, 30). Mag toggle: top-3 right-3.
// Prev/Next: bottom 20px, gap-3 (12px), centered → centers at ±24px from middle.
const nearAnyControl = (x: number, y: number, w: number, h: number, safeRadius: number) => {
  const pts = [
    { x: 30, y: 30 },
    { x: w - 30, y: 30 },
    { x: w / 2 - 24, y: h - 38 },
    { x: w / 2 + 24, y: h - 38 },
  ];
  return pts.some((p) => Math.hypot(x - p.x, y - p.y) < safeRadius);
};

export default function PhotoLightbox({ photos, captions, initialIndex, onClose }: PhotoLightboxProps) {
  const [current, setCurrent] = useState(initialIndex);
  const [mounted, setMounted] = useState(false);
  const [direction, setDirection] = useState(0);
  const thumbRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const lastWheelTime = useRef(0);

  // Responsive magnifier radius
  const [magRadius, setMagRadius] = useState(MAG_RADIUS_DESKTOP);
  useEffect(() => {
    const update = () => setMagRadius(window.innerWidth < 768 ? MAG_RADIUS_MOBILE : MAG_RADIUS_DESKTOP);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Magnifier state
  const [magnifierOn, setMagnifierOn] = useState(false);
  const [magPos, setMagPos] = useState<{ x: number; y: number } | null>(null);
  const [magFrozen, setMagFrozen] = useState(false);
  const imgSizeRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Clear magnifier position when switching photos
  useEffect(() => {
    setMagPos(null);
  }, [current]);

  // When magnifier turns on, place the lens at the per-image default
  // position (normalized 0-1, falls back to center) and freeze mouse
  // tracking for a short beat so viewers can read the default framing.
  useEffect(() => {
    if (!magnifierOn) {
      setMagFrozen(false);
      return;
    }
    const el = imgRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    imgSizeRef.current = { w: rect.width, h: rect.height };
    const def =
      MAG_DEFAULT_POS_BY_INDEX[current] ?? { x: 0.5, y: 0.5, dx: 0, dy: 0 };
    const scale = rect.width / REF_WIDTH;
    setMagPos({
      x: rect.width * def.x + def.dx * scale,
      y: rect.height * def.y + def.dy * scale,
    });
    setMagFrozen(true);
    const id = setTimeout(() => setMagFrozen(false), MAG_FREEZE_MS);
    return () => clearTimeout(id);
  }, [magnifierOn, current]);

  // Turn magnifier off if the current image isn't magnifier-enabled.
  const magAllowed = current in MAG_DEFAULT_POS_BY_INDEX;
  useEffect(() => {
    if (!magAllowed && magnifierOn) {
      setMagnifierOn(false);
      setMagPos(null);
    }
  }, [magAllowed, magnifierOn]);

  useEffect(() => { setMounted(true); }, []);

  const prev = () => { setDirection(-1); setCurrent((i) => (i - 1 + photos.length) % photos.length); };
  const next = () => { setDirection(1);  setCurrent((i) => (i + 1) % photos.length); };

  const safeRadius =
    CONTROL_SAFE_RADIUS_BY_INDEX[current] ?? CONTROL_SAFE_RADIUS_DEFAULT;

  const rafIdRef = useRef(0);
  const handleImgMove = (e: React.MouseEvent<HTMLImageElement>) => {
    if (!magnifierOn || magFrozen) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.clientX;
    const clientY = e.clientY;
    cancelAnimationFrame(rafIdRef.current);
    rafIdRef.current = requestAnimationFrame(() => {
      imgSizeRef.current = { w: rect.width, h: rect.height };
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      if (nearAnyControl(x, y, rect.width, rect.height, safeRadius)) {
        setMagPos(null);
        return;
      }
      setMagPos({ x, y });
    });
  };

  const handleImgLeave = () => {
    if (magFrozen) return;
    setMagPos(null);
  };

  const handleImgClick = () => {
    if (!magnifierOn) return;
    setMagnifierOn(false);
    setMagPos(null);
  };

  const handleImgTouch = (e: React.TouchEvent<HTMLImageElement>) => {
    if (!magnifierOn || magFrozen) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const t = e.touches[0];
    imgSizeRef.current = { w: rect.width, h: rect.height };
    const x = t.clientX - rect.left;
    const y = t.clientY - rect.top;
    if (nearAnyControl(x, y, rect.width, rect.height, safeRadius)) {
      setMagPos(null);
      return;
    }
    setMagPos({ x, y });
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Scroll active thumbnail into view
  useEffect(() => {
    const el = thumbRef.current?.children[current] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [current]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  if (!mounted) return null;

  const caption = captions?.[current];

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-4"
      style={{
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
      }}
      onClick={onClose}
    >
      {/* ── Photo + overlaid controls ─────────────────────────── */}
      <div
        className="flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (magnifierOn) return;
          const diff = touchStartX.current - e.changedTouches[0].clientX;
          if (Math.abs(diff) > 40) {
            if (diff > 0) next(); else prev();
          }
        }}
        onWheel={(e) => {
          if (Math.abs(e.deltaX) < Math.abs(e.deltaY)) return; // vertical scroll — ignore
          const now = Date.now();
          if (now - lastWheelTime.current < 400) return; // debounce
          lastWheelTime.current = now;
          if (e.deltaX > 0) next(); else prev();
        }}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            initial={{ opacity: 0, scale: 0.97, x: direction * 32 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.97, x: direction * -32 }}
            transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ display: "inline-block", position: "relative" }}
          >
            {/* Photo */}
            <img
              ref={imgRef}
              src={photos[current]}
              alt={`Photo ${current + 1} of ${photos.length}`}
              className="block select-none"
              style={{
                maxHeight: "calc(100vh - 9rem)",
                maxWidth: "calc(100vw - 2rem)",
                borderRadius: "22px",
                boxShadow: "0 40px 80px rgba(0,0,0,0.55), 0 8px 24px rgba(0,0,0,0.35)",
                cursor: magnifierOn && magPos ? "none" : "default",
              }}
              draggable={false}
              onMouseMove={handleImgMove}
              onMouseLeave={handleImgLeave}
              onClick={handleImgClick}
              onTouchStart={handleImgTouch}
              onTouchMove={handleImgTouch}
              onTouchEnd={handleImgLeave}
            />

            {/* SVG turbulence filter — gives the lens its liquid distortion */}
            <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
              <defs>
                <filter id="liquid-lens" x="-20%" y="-20%" width="140%" height="140%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="3" seed="4" result="noise" />
                  <feDisplacementMap in="SourceGraphic" in2="noise" scale="26" xChannelSelector="R" yChannelSelector="G" />
                </filter>
              </defs>
            </svg>

            {/* Magnifier circle — translucent liquid glass lens */}
            <AnimatePresence>
            {magnifierOn && magPos && imgSizeRef.current.w > 0 && (
              <motion.div
                key="mag-lens"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.55 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.55 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="absolute pointer-events-none"
                style={{
                  left: magPos.x - magRadius,
                  top: magPos.y - magRadius,
                  width: magRadius * 2,
                  height: magRadius * 2,
                  borderRadius: "50%",
                  overflow: "hidden",
                  zIndex: 20,
                  boxShadow: [
                    "0 22px 70px rgba(0,0,0,0.55)",
                    "0 0 0 1.5px rgba(255,255,255,0.6)",
                    "0 0 0 5px rgba(0,0,0,0.18)",
                    "0 0 60px rgba(180,210,255,0.22)",
                    "inset 0 4px 14px rgba(255,255,255,0.5)",
                    "inset 0 -10px 26px rgba(0,0,0,0.22)",
                    "inset 0 0 80px rgba(255,255,255,0.12)",
                  ].join(", "),
                }}
              >
                {/* Zoomed photo layer — fully opaque to avoid ghost/burn-in against the photo behind */}
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `url(${photos[current]})`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: `${imgSizeRef.current.w * MAG_FACTOR}px ${imgSizeRef.current.h * MAG_FACTOR}px`,
                    backgroundPosition: `${-(magPos.x * MAG_FACTOR - magRadius)}px ${-(magPos.y * MAG_FACTOR - magRadius)}px`,
                    filter: "url(#liquid-lens) saturate(115%)",
                  }}
                />
                {/* Frosted translucent glass tint — gives the lens its translucent quality without ghosting */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    borderRadius: "50%",
                    background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 55%, rgba(255,255,255,0.14) 100%)",
                    backdropFilter: "blur(0.5px)",
                    WebkitBackdropFilter: "blur(0.5px)",
                  }}
                />
                {/* Crystal highlight — top-left specular + soft prism tint */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    borderRadius: "50%",
                    background: [
                      "radial-gradient(circle at 26% 20%, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.14) 24%, transparent 48%)",
                      "radial-gradient(circle at 72% 78%, rgba(170,200,255,0.22) 0%, transparent 55%)",
                      "radial-gradient(circle at 82% 18%, rgba(255,200,220,0.14) 0%, transparent 42%)",
                      "radial-gradient(circle at 50% 50%, transparent 60%, rgba(255,255,255,0.08) 100%)",
                    ].join(", "),
                  }}
                />
                {/* Crescent rim highlight */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    borderRadius: "50%",
                    boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.6), inset 3px 4px 0 0 rgba(255,255,255,0.4), inset -2px -3px 0 0 rgba(255,255,255,0.18)",
                  }}
                />
                {/* "click to [minimize]" hint — sits along the bottom arc of the lens */}
                <div
                  className="absolute flex items-center gap-2"
                  style={{
                    left: "50%",
                    bottom: 34,
                    transform: "translateX(-50%)",
                    pointerEvents: "auto",
                  }}
                >
                  <span
                    className="font-sf-text font-semibold"
                    style={{
                      fontSize: 15,
                      letterSpacing: 0.2,
                      color: "rgba(255,255,255,0.98)",
                      textShadow:
                        "0 2px 18px rgba(0,0,0,1), 0 0 28px rgba(0,0,0,1), 0 0 48px rgba(0,0,0,0.95), 0 0 70px rgba(0,0,0,0.8)",
                    }}
                  >
                    press to
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setMagnifierOn(false);
                      setMagPos(null);
                    }}
                    aria-label="Minimize magnifier"
                    className="flex items-center justify-center cursor-pointer"
                    style={{
                      ...glassBtn,
                      height: 26,
                      width: 26,
                    }}
                  >
                    <Minimize2 size={14} strokeWidth={2.2} color="rgba(255,255,255,0.96)" />
                  </button>
                </div>
              </motion.div>
            )}
            </AnimatePresence>

            {/* Close — top left of photo */}
            <button
              onClick={onClose}
              onMouseEnter={() => setMagPos(null)}
              className="photo-ctrl absolute top-3 left-3 flex items-center justify-center h-9 w-9 cursor-pointer"
              style={glassBtn}
              aria-label="Close"
            >
              <X size={15} strokeWidth={2} color="rgba(255,255,255,0.92)" />
            </button>

            {/* Magnifier toggle — top right of photo */}
            {magAllowed && (
            <button
              onMouseEnter={() => setMagPos(null)}
              onClick={(e) => {
                e.stopPropagation();
                setMagnifierOn((v) => {
                  if (v) setMagPos(null);
                  return !v;
                });
              }}
              aria-label={magnifierOn ? "Turn off magnifier" : "Turn on magnifier"}
              aria-pressed={magnifierOn}
              className="photo-ctrl absolute top-3 right-3 flex items-center justify-center h-9 w-9 cursor-pointer"
              style={{
                ...glassBtn,
                background: magnifierOn ? "rgba(255,255,255,0.22)" : glassBtn.background,
                border: magnifierOn
                  ? "1px solid rgba(255,255,255,0.55)"
                  : glassBtn.border,
                boxShadow: magnifierOn
                  ? "0 0 22px rgba(255,255,255,0.40), 0 0 0 1px rgba(255,255,255,0.35), inset 0 1px 0 rgba(255,255,255,0.45)"
                  : undefined,
              }}
            >
              <Search size={15} strokeWidth={2.2} color="rgba(255,255,255,0.95)" />
            </button>
            )}

            {/* Prev + Next — bottom center, 20px above bottom */}
            <div
              className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3"
              style={{ bottom: 20 }}
            >
              <button
                onClick={prev}
                className="photo-ctrl flex items-center justify-center h-9 w-9 cursor-pointer"
                style={glassBtn}
                aria-label="Previous"
              >
                <ChevronLeft size={17} strokeWidth={2} color="rgba(255,255,255,0.92)" />
              </button>
              <button
                onClick={next}
                className="photo-ctrl flex items-center justify-center h-9 w-9 cursor-pointer"
                style={glassBtn}
                aria-label="Next"
              >
                <ChevronRight size={17} strokeWidth={2} color="rgba(255,255,255,0.92)" />
              </button>
            </div>

            {/* Caption — bottom left of photo */}
            {caption && (
              <motion.div
                key={`caption-${current}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, delay: 0.1 }}
                className="absolute bottom-4 left-4"
              >
                <p className="font-sf-display font-semibold text-white text-[15px] drop-shadow-lg">
                  {caption}
                </p>
              </motion.div>
            )}

            {/* iMessage bubble — 20px from right edge of photo */}
            <AnimatePresence>
              {caption && (
                <motion.div
                  key={`bubble-${current}`}
                  initial={{ opacity: 0, scale: 0.88, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 460, damping: 30, delay: 0.12 }}
                  className="absolute bottom-8"
                  style={{ right: 20 }}
                >
                  <div style={{ position: "relative" }}>
                    <svg
                      style={{ position: "absolute", left: -9, bottom: 6, display: "block" }}
                      width="11" height="16" viewBox="0 0 11 16"
                    >
                      <path d="M 11 0 C 7 1 1 5 0 9 C 1 13 5 15 11 16 C 7 12 6 8 8 4 Z" fill="#0B93F6" />
                    </svg>
                    <div
                      className="px-4 py-3 max-w-[200px]"
                      style={{ background: "#0B93F6", borderRadius: "18px 18px 18px 6px" }}
                    >
                      <p className="font-sf-text text-[13px] leading-relaxed text-white">{caption}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Thumbnail strip ───────────────────────────────────── */}
      <div
        ref={thumbRef}
        className="flex gap-2 overflow-x-auto max-w-full"
        style={{ scrollbarWidth: "none", padding: "6px 16px" }}
        onClick={(e) => e.stopPropagation()}
      >
        {photos.map((photo, i) => (
          <button
            key={i}
            onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
            className="relative shrink-0 overflow-hidden transition-all duration-200"
            style={{
              width: 52,
              height: 52,
              borderRadius: 10,
              boxShadow: i === current ? "0 0 0 2.5px rgba(255,255,255,0.95)" : "none",
              opacity: i === current ? 1 : 0.5,
              transform: i === current ? "scale(1.08)" : "scale(1)",
            }}
            aria-label={`Go to photo ${i + 1}`}
          >
            <img
              src={photo}
              alt=""
              className="w-full h-full object-cover"
              draggable={false}
            />
          </button>
        ))}
      </div>
    </motion.div>,
    document.body
  );
}
