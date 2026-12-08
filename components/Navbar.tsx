// نوار ناوبری چسبان: لینک‌های بخش‌ها با حالت فعال قرصی، نوار پیشرفت اسکرول، سوییچر زبان و تم، و منوی موبایل
"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import type { Locale } from "@/lib/i18n";
import type { Dict } from "@/lib/content";
import { useUI } from "@/store/ui";

export function LangSwitch({ locale }: { locale: Locale }) {
  const path = usePathname();
  const href = (l: Locale) => path.replace(/^\/(en|fa)/, `/${l}`) || `/${l}`; // keeps the current page
  return (
    <div className="flex font-mono text-xs" role="group" aria-label="Language">
      {(["en", "fa"] as Locale[]).map((l) => (
        <Link key={l} href={href(l)} hrefLang={l} aria-current={l === locale}
          className={`px-2 py-2 uppercase ${l === locale ? "text-accent" : "text-muted hover:text-ink"}`}>{l}</Link>
      ))}
    </div>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme } = useUI();
  return (
    <button onClick={toggleTheme} aria-label="Toggle theme" className="grid h-10 w-10 place-items-center text-muted hover:text-ink">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        {theme === "dark" ? <circle cx="8" cy="8" r="3.5" /> : <path d="M13 9.5A5.5 5.5 0 116.5 3a4.5 4.5 0 006.5 6.5z" />}
      </svg>
    </button>
  );
}

export default function Navbar({ locale, d }: { locale: Locale; d: Dict }) {
  const { menuOpen, setMenu } = useUI();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const { scrollYProgress } = useScroll(); // پیشرفت اسکرول برای نوار سبز بالای صفحه

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" });
    d.nav.forEach((n) => { const el = document.getElementById(n.id); el && io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, [d.nav]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${scrolled || menuOpen ? "border-line bg-bg/85 backdrop-blur-md" : "border-transparent"}`}>
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Main">
        <a href="#home" className="font-display text-lg font-bold tracking-tight" dir="ltr">AV<span className="text-accent">.</span></a>
        <ul className="hidden items-center gap-1 md:flex">
          {d.nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined}
                className={`relative px-3 py-2 text-sm transition-colors ${active === n.id ? "text-ink" : "text-muted hover:text-ink"}`}>
                {n.label}
                {active === n.id && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-accent/15" />}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          <LangSwitch locale={locale} /><ThemeToggle />
          <button className="grid h-10 w-10 place-items-center md:hidden" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenu(!menuOpen)}>
            <span className="grid gap-1.5"><i className={`block h-px w-5 bg-ink transition-transform ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`} />
              <i className={`block h-px w-5 bg-ink transition-transform ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`} /></span>
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {menuOpen && (
          <motion.ul initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="container-x overflow-hidden pb-4 md:hidden">
            {d.nav.map((n) => (
              <li key={n.id} className="border-t border-line">
                <a href={`#${n.id}`} onClick={() => setMenu(false)} className="flex min-h-[48px] items-center text-lg">{n.label}</a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
      <motion.span style={{ scaleX: scrollYProgress }} className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent rtl:origin-right" />
    </header>
  );
}
