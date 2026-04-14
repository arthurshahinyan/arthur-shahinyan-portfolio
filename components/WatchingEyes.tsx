"use client";

import { useEffect, useRef, useState } from "react";

const TRAVEL     = 2.2;
const WAKE_DELAY = 5000; // ms static before tracking starts

export default function WatchingEyes({ className }: { className?: string }) {
  const [tracking, setTracking] = useState(false);
  const [leftOff,  setLeftOff]  = useState({ x: 0, y: 0 });
  const [rightOff, setRightOff] = useState({ x: 0, y: 0 });
  const leftRef  = useRef<SVGEllipseElement>(null);
  const rightRef = useRef<SVGEllipseElement>(null);

  // Stay static for 5 s, then begin tracking
  useEffect(() => {
    const t = setTimeout(() => setTracking(true), WAKE_DELAY);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!tracking) return;
    const calc = (el: SVGEllipseElement | null, e: MouseEvent) => {
      if (!el) return { x: 0, y: 0 };
      const r   = el.getBoundingClientRect();
      const cx  = r.left + r.width  / 2;
      const cy  = r.top  + r.height / 2;
      const ang = Math.atan2(e.clientY - cy, e.clientX - cx);
      return { x: Math.cos(ang) * TRAVEL, y: Math.sin(ang) * TRAVEL };
    };
    const handler = (e: MouseEvent) => {
      setLeftOff(calc(leftRef.current, e));
      setRightOff(calc(rightRef.current, e));
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [tracking]);

  // Each eye: horizontal oval like the real emoji
  // Left eye center (11, 12), Right eye center (34, 12)
  return (
    <svg
      width="45"
      height="24"
      viewBox="0 0 45 24"
      className={className}
      style={{ display: "inline-block", verticalAlign: "-0.25em" }}
      aria-hidden="true"
    >
      {/* ── Left eye ── */}
      {/* sclera */}
      <ellipse ref={leftRef} cx="11" cy="12" rx="10.5" ry="11" fill="#fff9f5" stroke="#1d1512" strokeWidth="1.2" />
      {/* upper-lid shadow */}
      <path d="M 1,10 Q 11,1 21,10" fill="none" stroke="#c8a090" strokeWidth="0.8" opacity="0.5" />
      {/* iris */}
      <circle cx={11 + leftOff.x} cy={12 + leftOff.y} r="6.8" fill="#2b1a0e" />
      {/* pupil */}
      <circle cx={11 + leftOff.x} cy={12 + leftOff.y} r="3.8" fill="#0d0905" />
      {/* specular highlight */}
      <circle cx={11 + leftOff.x + 1.8} cy={12 + leftOff.y - 1.8} r="1.5" fill="white" opacity="0.75" />

      {/* ── Right eye ── */}
      <ellipse ref={rightRef} cx="34" cy="12" rx="10.5" ry="11" fill="#fff9f5" stroke="#1d1512" strokeWidth="1.2" />
      <path d="M 23.5,10 Q 34,1 44.5,10" fill="none" stroke="#c8a090" strokeWidth="0.8" opacity="0.5" />
      <circle cx={34 + rightOff.x} cy={12 + rightOff.y} r="6.8" fill="#2b1a0e" />
      <circle cx={34 + rightOff.x} cy={12 + rightOff.y} r="3.8" fill="#0d0905" />
      <circle cx={34 + rightOff.x + 1.8} cy={12 + rightOff.y - 1.8} r="1.5" fill="white" opacity="0.75" />
    </svg>
  );
}
