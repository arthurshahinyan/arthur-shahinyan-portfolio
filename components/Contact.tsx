"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Download } from "lucide-react";
import { useDarkMode } from "./useDarkMode";

const MAGICAL_LIGHT = "linear-gradient(135deg, #3949ab 0%, #1976d2 30%, #0097a7 65%, #26c6da 100%)";
const MAGICAL_DARK  = "linear-gradient(135deg, #a855f7 0%, #d946ef 35%, #ec4899 65%, #f472b6 100%)";

// UCI Spring 2026 Commencement
const GRADUATION = new Date("2026-06-14T08:30:00");

function useCountdown(target: Date) {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const tick = () => {
      const diff = target.getTime() - Date.now();
      if (diff <= 0) { setTimeLeft("Graduated!"); return; }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTimeLeft(`${d}d ${h}h ${m}m ${s}s`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  return timeLeft;
}

export default function Contact() {
  const countdown = useCountdown(GRADUATION);
  const { dark } = useDarkMode();
  const magicalGradient = dark ? MAGICAL_DARK : MAGICAL_LIGHT;

  return (
    <footer id="contact" className="relative bg-[#f5f5f7] overflow-hidden">
      <div className="mx-auto max-w-4xl px-6 pt-[80px] md:pt-[112px] pb-16 text-center">

        {/* Status indicator */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-8 flex justify-center"
        >
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-sf-text text-[13px] font-medium"
            role="status"
            aria-label="Availability status"
            style={
              dark
                ? {
                    background: "rgba(34,197,94,0.15)",
                    border: "1px solid rgba(74,222,128,0.40)",
                    color: "#86efac",
                    boxShadow: "0 0 24px rgba(52,211,153,0.35), inset 0 1px 0 rgba(255,255,255,0.12)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                  }
                : {
                    background: "#ffffff",
                    border: "1px solid #b7e4c7",
                    color: "#1b5e20",
                    boxShadow: "none",
                    backdropFilter: "none",
                    WebkitBackdropFilter: "none",
                  }
            }
          >
            <span
              className="inline-block h-2 w-2 rounded-full"
              aria-hidden="true"
              style={{ background: dark ? "#86efac" : "#2e7d32" }}
            />
            Graduating in {countdown} ツ
          </span>
        </motion.div>

        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.05, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-4 font-sf-text text-[12px] font-semibold uppercase tracking-[0.12em] text-[#aeaeb2]"
        >
          Contact
        </motion.p>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          className="font-sf-display font-bold tracking-tightest text-[#1d1d1f] text-4xl sm:text-5xl md:text-6xl leading-[1.06] mb-5"
        >
          Let&apos;s build something
          <br />
          <span
            className="gradient-text"
            style={{
              fontSize: "0.7em",
              verticalAlign: "0.15em",
              backgroundImage: magicalGradient,
            }}
          >✨</span>{" "}
          <span
            className="gradient-text"
            style={{ backgroundImage: magicalGradient }}
          >magical</span>{" "}
          <span
            className="gradient-text"
            style={{
              fontSize: "0.7em",
              verticalAlign: "0.15em",
              backgroundImage: magicalGradient,
            }}
          >✨</span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          className="font-sf-text text-[17px] leading-relaxed text-[#6e6e73] mb-10 max-w-xl mx-auto"
        >
          I&apos;m always excited to connect with designers, engineers, and teams
          doing meaningful work. Say hello.
        </motion.p>

        {/* CTA links */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 md:mb-[112px]"
        >
          <a
            href="mailto:aashahin@uci.edu"
            className="
              group flex items-center gap-2.5
              rounded-full bg-[#0071e3] px-8 py-3
              font-sf-text text-[19px] font-medium text-white
              hover:bg-[#0077ed] active:scale-[0.98]
              transition-all duration-200 ease-out
              shadow-[0_4px_16px_rgba(0,113,227,0.25)]
            "
            aria-label="Send email to Arthur Shahinyan"
          >
            <Mail aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={2.25} />
            aashahin@uci.edu
          </a>

          <a
            href="https://www.linkedin.com/in/arthur-shahinyan-ba0558311"
            target="_blank"
            rel="noopener noreferrer"
            className="
              group flex items-center gap-2.5
              rounded-full border border-[#d2d2d7] bg-white
              px-8 py-3
              font-sf-text text-[19px] font-medium text-[#1d1d1f]
              active:scale-[0.98]
              transition-all duration-200 ease-out
              linkedin-cta
            "
            aria-label="Arthur Shahinyan on LinkedIn (opens in new tab)"
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
            </svg>
            <span className="inline-flex items-center">
              LinkedIn
              <span
                className="inline-block max-w-0 overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:max-w-[1.5em] group-hover:opacity-100 group-hover:ml-1.5"
                aria-hidden="true"
              >
                👀
              </span>
            </span>
          </a>
        </motion.div>

        {/* Secondary CTAs — GitHub + Resume */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 -mt-[90px] mb-16 md:mb-[112px]"
        >
          <a
            href="https://github.com/arthurshahinyan"
            target="_blank"
            rel="noopener noreferrer"
            className="
              group flex items-center gap-2
              rounded-full border border-[#d2d2d7] bg-white
              px-6 py-2.5
              font-sf-text text-[15px] font-medium text-[#1d1d1f]
              active:scale-[0.98]
              transition-all duration-200 ease-out
              linkedin-cta
            "
            aria-label="Arthur Shahinyan on GitHub (opens in new tab)"
          >
            <svg
              aria-hidden="true"
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
            GitHub
          </a>

          <a
            href="/Arthurshahinyanresume2026.pdf"
            download
            className="
              group flex items-center gap-2
              rounded-full border border-[#d2d2d7] bg-white
              px-6 py-2.5
              font-sf-text text-[15px] font-medium text-[#1d1d1f]
              active:scale-[0.98]
              transition-all duration-200 ease-out
              linkedin-cta
            "
            aria-label="Download Arthur Shahinyan's resume (PDF)"
          >
            <Download aria-hidden="true" className="h-[17px] w-[17px]" strokeWidth={2.25} />
            Resume
          </a>
        </motion.div>

        {/* Divider */}
        <div
          className="mx-auto mb-8 h-px max-w-xs bg-gradient-to-r from-transparent via-[#d2d2d7] to-transparent"
          aria-hidden="true"
        />

        {/* Copyright */}
        <p className="font-sf-text text-[12px] text-[#aeaeb2] select-none">
          © {new Date().getFullYear()} Arthur Shahinyan. Designed in California.
        </p>
      </div>
    </footer>
  );
}
