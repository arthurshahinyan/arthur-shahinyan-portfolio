"use client";

import { ReactNode, CSSProperties, ElementType } from "react";

type Intensity = "subtle" | "medium" | "strong";
type Radius = "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "full";

interface LiquidGlassProps {
  children: ReactNode;
  intensity?: Intensity;
  radius?: Radius;
  className?: string;
  style?: CSSProperties;
  as?: ElementType;
}

const intensityMap: Record<Intensity, { blur: string; sat: string }> = {
  subtle: { blur: "blur(16px)", sat: "saturate(160%)" },
  medium: { blur: "blur(24px)", sat: "saturate(180%)" },
  strong: { blur: "blur(40px)", sat: "saturate(200%)" },
};

const radiusMap: Record<Radius, string> = {
  sm: "8px",
  md: "12px",
  lg: "16px",
  xl: "18px",
  "2xl": "22px",
  "3xl": "28px",
  full: "9999px",
};

export default function LiquidGlass({
  children,
  intensity = "medium",
  radius = "2xl",
  className = "",
  style = {},
  as: Tag = "div",
}: LiquidGlassProps) {
  const { blur, sat } = intensityMap[intensity];
  const borderRadius = radiusMap[radius];

  const glassStyle: CSSProperties = {
    backdropFilter: `${blur} ${sat}`,
    WebkitBackdropFilter: `${blur} ${sat}`,
    borderRadius,
    ...style,
  };

  return (
    <Tag
      className={`liquid-glass gradient-border ${className}`}
      style={glassStyle}
      data-intensity={intensity}
    >
      {children}
    </Tag>
  );
}
