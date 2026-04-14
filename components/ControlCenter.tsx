"use client";

import { motion } from "framer-motion";
import { Mail, Link2, GitBranch } from "lucide-react";

const controls = [
  {
    icon: Link2,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/arthur-shahinyan-ba0558311",
  },
  {
    icon: GitBranch,
    label: "GitHub",
    href: "https://github.com/arthurshahinyan",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:aashahin@uci.edu",
  },
];

const tileStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.10)",
  border: "1px solid rgba(255,255,255,0.16)",
  borderRadius: 14,
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
};

export default function ControlCenter() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed right-5 z-40"
      style={{ top: 82 }}
      aria-label="Quick links"
    >
      {/* Outer pill — liquid glass */}
      <div
        className="flex items-center gap-2 px-3 py-3"
        style={{
          borderRadius: 24,
          background: "rgba(22, 22, 24, 0.58)",
          backdropFilter: "blur(48px) saturate(200%) brightness(1.1)",
          WebkitBackdropFilter: "blur(48px) saturate(200%) brightness(1.1)",
          border: "1px solid rgba(255,255,255,0.13)",
          boxShadow:
            "0 2px 24px rgba(0,0,0,0.22), 0 1px 0 rgba(255,255,255,0.18) inset, 0 -1px 0 rgba(0,0,0,0.3) inset",
        }}
      >
        {controls.map(({ icon: Icon, label, href }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            aria-label={label}
            className="group flex items-center justify-center w-10 h-10 transition-all duration-150 active:scale-90"
            style={tileStyle}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background =
                "rgba(255,255,255,0.20)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background =
                "rgba(255,255,255,0.10)";
            }}
          >
            <Icon
              size={17}
              strokeWidth={1.8}
              className="text-white opacity-85 group-hover:opacity-100 transition-opacity"
            />
          </a>
        ))}
      </div>
    </motion.div>
  );
}
