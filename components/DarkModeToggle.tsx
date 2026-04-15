"use client";

import { Moon, SunMedium } from "lucide-react";
import { AnimatePresence, motion, useAnimation } from "framer-motion";
import { useDarkMode } from "./useDarkMode";

export default function DarkModeToggle() {
  const { dark, setDark } = useDarkMode();
  const controls = useAnimation();

  const handleClick = () => {
    controls.start({
      rotateY: [0, 360],
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    });
    setDark(!dark);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed z-[60] right-5 top-20 md:top-auto md:bottom-6 md:right-6"
      style={{ perspective: 600 }}
    >
      <motion.button
        type="button"
        onClick={handleClick}
        animate={controls}
        aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        aria-pressed={dark}
        className="group relative flex items-center justify-center h-10 w-10 cursor-pointer select-none active:scale-[0.94]"
        style={{
          borderRadius: 999,
          background: dark ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.55)",
          backdropFilter: "blur(24px) saturate(180%)",
          WebkitBackdropFilter: "blur(24px) saturate(180%)",
          border: dark ? "1px solid rgba(255,255,255,0.10)" : "1px solid rgba(0,0,0,0.06)",
          boxShadow: dark
            ? "0 4px 18px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.10), inset 0 -1px 0 rgba(0,0,0,0.25)"
            : "0 4px 14px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.85), inset 0 -1px 0 rgba(0,0,0,0.04)",
          transition: "background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease",
          transformStyle: "preserve-3d",
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={dark ? "moon" : "sun"}
            initial={{ rotate: -55, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 55, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.32, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex items-center justify-center"
          >
            {dark ? (
              <Moon size={15} strokeWidth={2.2} style={{ color: "rgba(255,255,255,0.88)" }} />
            ) : (
              <SunMedium size={16} strokeWidth={2.4} style={{ color: "rgba(40,40,45,0.78)" }} />
            )}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </motion.div>
  );
}
