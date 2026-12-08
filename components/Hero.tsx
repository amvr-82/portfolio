"use client";
// بخش هیرو (اولین چیزی که بازدیدکننده می‌بیند):
// تیتر بزرگ با خط‌خطی دست‌نویس زیر «code & purpose»، دکمه‌ها، و قاب بوم زنده + نشان چرخان
import { motion } from "framer-motion";
import type { Locale } from "@/lib/i18n";
import { Dict, LINKS } from "@/lib/content";
import { ArrowCircle, Plus } from "./ui";
import FlowField from "./FlowField";

/** خط‌خطی دست‌نویس که بعد از ظاهر شدن تیتر کشیده می‌شود */

const Scribble = () => (
  <svg
    className="absolute -bottom-2 start-0 h-3 w-full text-accent md:-bottom-3 md:h-4"
    viewBox="0 0 200 12"
    preserveAspectRatio="none"
    fill="none"
    aria-hidden
  >
    <path
      d="M2 8 C 40 2, 70 12, 110 6 S 170 3, 198 7"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
      pathLength="1"
      className="scribble-line"
    />
  </svg>
);

/** نشان چرخان دور حرف AV؛ متن لاتین است تا در هر دو زبان درست دیده شود */
const Badge = ({ className = "" }: { className?: string }) => (
  <div
    className={`grid h-28 w-28 place-items-center rounded-full border border-line bg-bg md:h-32 md:w-32 ${className}`}
    dir="ltr"
  >
    <svg
      viewBox="0 0 120 120"
      className="spin-slow absolute inset-0"
      aria-hidden
    >
      <defs>
        <path
          id="circ"
          d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0"
        />
      </defs>
      <text className="fill-ink font-mono" fontSize="9.5" letterSpacing="2.2">
        <textPath href="#circ">
          FRONT-END • REACT • NEXT.JS • TYPESCRIPT •
        </textPath>
      </text>
    </svg>
    <span className="relative grid h-14 w-14 place-items-center rounded-full bg-pop font-display text-lg font-bold text-black">
      AV
    </span>
  </div>
);

export default function Hero({ locale, d }: { locale: Locale; d: Dict }) {
  const h = d.hero;
  const item = (i: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay: 0.08 * i },
  });
  return (
    <section id="home" className="relative isolate">
      {/* لایه‌های فضا: درخشش و شبکه‌ی کم‌رنگ */}
      <div className="glow absolute inset-0 -z-10" />
      <div className="grid-bg absolute inset-0 -z-10" />
      <div className="container-x grid min-h-[92svh] items-center gap-14 pb-20 pt-28 lg:grid-cols-12">
        {/* ستون متن */}
        <div className="lg:col-span-7">
          <motion.p
            {...item(0)}
            className="label inline-flex items-center gap-2 rounded-full border border-accent/40 bg-surface/70 px-3 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_rgb(var(--accent))]" />
            {h.badge}
          </motion.p>
          <motion.h1
            {...item(1)}
            className="mt-6 max-w-[15ch] font-display text-[clamp(2.7rem,7vw,6rem)] font-bold leading-[1] tracking-tight"
          >
            {h.pre}
            <span className="relative inline-block whitespace-nowrap text-accent">
              {h.hl}
              <Scribble />
            </span>
            {h.post}
          </motion.h1>
          <motion.p
            {...item(2)}
            className="mt-8 max-w-[52ch] text-lg text-muted"
          >
            {h.desc}
          </motion.p>
          <motion.div {...item(3)} className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="btn !pe-1.5 bg-accent text-[rgb(var(--on-accent))] hover:-translate-y-0.5"
            >
              {h.cta1}
              <ArrowCircle />
            </a>
            <a
              href={LINKS.resume}
              download
              className="btn border border-accent/40 bg-surface/60 hover:-translate-y-0.5 hover:border-accent"
            >
              {h.cta2}
            </a>
          </motion.div>
          <motion.div
            {...item(4)}
            className="mt-8 flex gap-6 font-mono text-xs text-muted"
            dir="ltr"
          >
            <a
              className="hover:text-accent"
              href={LINKS.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              className="hover:text-accent"
              href={LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </motion.div>
        </div>
        {/* ستون تصویر: قاب فنی با بوم زنده */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:me-0 lg:ms-auto"
          dir="ltr"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface/60">
            <FlowField />
            <Plus className="start-2 top-2" />
            <Plus className="end-2 top-2" />
            <Plus className="bottom-2 start-2" />
            <Plus className="bottom-2 end-2" />
            <span className="absolute start-4 top-4 rounded-full bg-pop px-2.5 py-1 font-mono text-[10px] font-semibold text-black">
              FIG. 01
            </span>
            <span className="label absolute bottom-4 end-4 !normal-case">
              structure / motion
            </span>
          </div>
          <Badge className="absolute -bottom-8 start-3 md:-start-10" />
        </motion.div>
      </div>
    </section>
  );
}
