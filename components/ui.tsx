"use client";
// ابزارهای مشترک رابط: فلش، انیمیشن ظاهر شدن، تیتر بخش‌ها، برچسب، و نور دنبال‌کننده ماوس
import { motion } from "framer-motion";
import type { PointerEvent } from "react";

/** فلش ساده؛ در حالت راست‌به‌چپ (فارسی) خودکار برعکس می‌شود */
export const Arrow = ({ className = "" }: { className?: string }) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className={`rtl:-scale-x-100 ${className}`} aria-hidden>
    <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

/** دکمه‌ی دایره‌ای سبز با فلش، مثل نمونه‌ی مرجع */
export const ArrowCircle = () => (
  <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-[rgb(var(--on-accent))]"><Arrow /></span>
);

/** علامت + کوچک برای گوشه‌ی قاب‌ها (حس نقشه‌کشی فنی) */
export const Plus = ({ className = "" }: { className?: string }) => (
  <svg width="11" height="11" viewBox="0 0 11 11" className={`absolute text-accent ${className}`} aria-hidden>
    <path d="M5.5 0v11M0 5.5h11" stroke="currentColor" />
  </svg>
);

/** مختصات ماوس را برای افکت .spot در CSS ذخیره می‌کند */
export const spotMove = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

/** ظاهر شدن نرم هنگام اسکرول (با prefers-reduced-motion در Providers خاموش می‌شود) */
export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

/** تیتر بخش: خط سبز، شماره‌ی توخالی و بزرگ در پس‌زمینه، و عنوان */
export function SectionHead({ index, title, sub }: { index: string; title: string; sub?: string }) {
  return (
    <Reveal className="relative mb-10 grid gap-3 md:mb-14 md:grid-cols-12">
      <span aria-hidden dir="ltr" className="outline-text pointer-events-none absolute -top-8 end-0 select-none font-display text-[7rem] font-bold leading-none opacity-70 md:-top-14 md:text-[12rem]">{index}</span>
      <span className="label relative md:col-span-2 md:pt-3"><i className="mb-3 block h-px w-16 bg-accent" />{index}</span>
      <div className="relative md:col-span-10">
        <h2 className="max-w-[18ch] font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">{title}</h2>
        {sub && <p className="mt-4 max-w-prose text-muted">{sub}</p>}
      </div>
    </Reveal>
  );
}

/** برچسب فناوری */
export const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="rounded-full border border-line bg-surface2/60 px-2.5 py-0.5 font-mono text-[11px] text-muted" dir="ltr">{children}</span>
);
