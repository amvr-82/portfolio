// بخش پایانی صفحه: دعوت به تماس (کارت تیره) و فوتر با نام بزرگ توخالی
import type { Locale } from "@/lib/i18n";
import { Dict, LINKS, NAME } from "@/lib/content";
import { Arrow } from "./ui";
import { LangSwitch } from "./Navbar";

export function Contact({ d }: { d: Dict }) {
  return (
    <section id="contact" className="container-x pb-24">
      {/* در تم روشن تیره است و در تم تاریک کمی بالاتر از زمینه */}
      <div className="relative overflow-hidden rounded-2xl bg-[#08100D] p-8 text-[#E8EEEA] dark:border dark:border-line dark:bg-surface2 md:p-16">
        <svg className="spin-slow pointer-events-none absolute -end-16 -top-16 h-80 w-80 text-accent opacity-40" viewBox="0 0 200 200" fill="none" aria-hidden>
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={20 + i * 14} y={20 + i * 14} width={160 - i * 28} height={160 - i * 28} stroke="currentColor" />)}
        </svg>
        <h2 className="relative max-w-[14ch] font-display text-5xl font-bold leading-[1] md:text-8xl">{d.contact.title}</h2>
        <p className="relative mt-6 max-w-[46ch] text-[#8FA39A]">{d.contact.sub}</p>
        <a href={`mailto:${LINKS.email}`} dir="ltr" className="relative mt-8 inline-block break-all font-display text-xl underline decoration-[#22C55E] decoration-2 underline-offset-8 md:text-3xl">{LINKS.email}</a>
        <div><a href={`mailto:${LINKS.email}`} className="btn relative mt-8 !pe-1.5 bg-[#22C55E] text-[#04180C] hover:-translate-y-0.5">{d.contact.cta}
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#04180C] text-[#22C55E]"><Arrow /></span></a></div>
      </div>
    </section>
  );
}

export function Footer({ locale, d }: { locale: Locale; d: Dict }) {
  return (
    <footer className="overflow-hidden border-t border-line">
      <div className="container-x grid gap-8 py-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-display text-lg font-bold" dir="ltr">AV<span className="text-accent">.</span></p>
          <p className="mt-2 text-sm">{NAME[locale]}</p><p className="label mt-1">{d.footer.role}</p>
        </div>
        <ul className="grid gap-1 text-sm md:col-span-4">
          {d.nav.map((n) => <li key={n.id}><a className="inline-flex min-h-[36px] items-center text-muted hover:text-accent" href={`#${n.id}`}>{n.label}</a></li>)}
        </ul>
        <div className="grid content-start gap-1 text-sm md:col-span-4" dir="ltr" style={{ justifyItems: locale === "fa" ? "end" : "start" }}>
          <a className="text-muted hover:text-accent" href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="text-muted hover:text-accent" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="text-muted hover:text-accent" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
          <LangSwitch locale={locale} />
        </div>
      </div>
      {/* نام بزرگ توخالی که از پایین صفحه بریده می‌شود */}
      <p aria-hidden dir="ltr" className="outline-text select-none whitespace-nowrap text-center font-display text-[clamp(3rem,13vw,13rem)] font-bold uppercase leading-[.8] opacity-80">Amirhossein</p>
      <div className="container-x border-t border-line py-5 text-xs text-muted">© {new Date().getFullYear()} {NAME[locale]}. {d.footer.rights}</div>
    </footer>
  );
}
