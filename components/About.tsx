"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

function useIsMobile(breakpoint = 768) {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    setMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [breakpoint]);
  return mobile;
}

const roles = ["Designer.", "Developer.", "UX Researcher.", "Technician.", "Creative.", "Nerd."];

const INITIAL_HOLD_MS = 5000;
const FAST_GAP_MS = 2000;
const SLOW_GAP_MS = 4000;
const FAST_LOOPS = 3;
const FLIP_DURATION_S = 0.45;

function CyclingRole() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let i = 0;
    let step = 0;
    let timeoutId: ReturnType<typeof setTimeout>;
    const tick = () => {
      i = (i + 1) % roles.length;
      step++;
      setIndex(i);
      const gap = step >= FAST_LOOPS * roles.length ? SLOW_GAP_MS : FAST_GAP_MS;
      timeoutId = setTimeout(tick, gap);
    };
    timeoutId = setTimeout(tick, INITIAL_HOLD_MS);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <span className="relative inline-block align-baseline">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={index}
          initial={{ y: "0.35em", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-0.35em", opacity: 0 }}
          transition={{ duration: FLIP_DURATION_S, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const skills: { label: string; href?: string; brand?: string }[] = [
  { label: "Sketch", href: "https://www.sketch.com", brand: "sketch" },
  { label: "Figma", href: "https://www.figma.com", brand: "figma" },
  { label: "Rapid Prototyping" },
  { label: "Information Architecture" },
  { label: "Design Systems" },
  { label: "User Research" },
  { label: "Usability Testing" },
  { label: "Apple HIG", href: "https://developer.apple.com/design/human-interface-guidelines", brand: "apple" },
  { label: "TypeScript", href: "https://www.typescriptlang.org", brand: "typescript" },
  { label: "Next.js", href: "https://nextjs.org", brand: "nextjs" },
  { label: "React", href: "https://react.dev", brand: "react" },
  { label: "Tailwind CSS", href: "https://tailwindcss.com", brand: "tailwind" },
  { label: "Motion", href: "https://motion.dev", brand: "motion" },
];

const EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.65, ease: EASE },
  }),
};

export default function About() {
  const mobile = useIsMobile();
  const vp = mobile ? undefined : { once: true, margin: "-80px" as const };
  const inView = mobile ? undefined : ("show" as const);
  const anim = mobile ? "show" : undefined;

  return (
    <section
      id="about"
      className="relative mx-auto max-w-6xl px-6 py-[80px] md:py-[140px]"
      aria-label="About Arthur Shahinyan"
    >
      {/* Section label */}
      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate={anim}
        whileInView={inView}
        viewport={vp}
        className="mb-12 font-sf-text text-[12px] font-semibold uppercase tracking-[0.12em] text-[#aeaeb2]"
      >
        About
      </motion.p>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-20 items-start">
        {/* ── Left: Headshot ────────────────────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate={anim}
          whileInView={inView}
          viewport={vp}
          className="flex justify-center md:justify-start"
        >
          <div className="relative">
            {/* Soft neutral shadow bloom */}
            <div
              className="absolute -inset-4 opacity-25 blur-2xl bg-[#d2d2d7]"
              style={{ borderRadius: "28%" }}
              aria-hidden="true"
            />
            {/* Photo — iPhone app icon shape */}
            <div
              className="relative z-10 h-96 w-96 md:h-[480px] md:w-[480px] overflow-hidden"
              style={{
                borderRadius: "22.5%",
                background: "#e8e8ed",
                boxShadow: "0 30px 80px rgba(0,0,0,0.12), 0 10px 30px rgba(0,0,0,0.06)",
              }}
            >
              <Image
                src="/headshot.jpg"
                alt="Arthur Shahinyan"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </motion.div>

        {/* ── Right: Bio + Skills ───────────────────────────────────────── */}
        <div>
          <motion.h2
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate={anim}
            whileInView={inView}
            viewport={vp}
            className="font-sf-display font-bold tracking-tight text-[#1d1d1f] text-4xl md:text-5xl leading-[1.08] mb-6"
          >
            I&apos;m a <CyclingRole />
            <br />
            Human-centered.
            <br />
            <span className="text-[#aeaeb2]">Result driven.</span>
          </motion.h2>

          <motion.div
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate={anim}
            whileInView={inView}
            viewport={vp}
            className="space-y-4 mb-8"
          >
            <p className="font-sf-text text-[17px] font-normal leading-relaxed text-[#6e6e73]">
              I&apos;m a 22-year-old from Los Angeles, CA, pursuing my B.S. in
              Informatics at UC Irvine. My mornings start on campus, whether it be lectures, design labs, or meetings with our capstone partners at Microsoft.
              My nights end at the Apple Store, repairing iPhones. Amidst all of the chaos,
              you&apos;ll either catch me at the gym, playing basketball, on the beach, or some weird combo of the three.
            </p>
            <p className="font-sf-text text-[17px] font-normal leading-relaxed text-[#6e6e73]">
              5 years is a lot of time in the tech sphere. Things have changed substiantially.
              Below are a few of my favorite technologies, resources, and skills 
              I&apos;ve picked up along the way.
            </p>
          </motion.div>

          {/* Skills pills */}
          <motion.div
            variants={fadeUp}
            custom={3}
            initial="hidden"
            animate={anim}
            whileInView={inView}
            viewport={vp}
            className="flex flex-wrap gap-2"
          >
            {skills.map((skill, i) => {
              const classes =
                "skill-pill inline-flex items-center rounded-full px-4 py-1.5 font-sf-text text-[13px] font-medium text-[#6e6e73] border border-[#d2d2d7] bg-white transition-all duration-300";
              const MotionTag = skill.href ? motion.a : motion.span;
              return (
                <MotionTag
                  key={skill.label}
                  custom={3 + i * 0.3}
                  variants={fadeUp}
                  initial="hidden"
                  animate={anim}
                  whileInView={inView}
                  viewport={vp}
                  className={classes}
                  data-brand={skill.brand}
                  {...(skill.href
                    ? {
                        href: skill.href,
                        target: "_blank",
                        rel: "noopener noreferrer",
                      }
                    : {})}
                >
                  {skill.label}
                </MotionTag>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
