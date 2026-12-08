"use client";
// بخش‌های میانی صفحه اصلی: نوار فناوری، آمار، پروژه‌ها، درباره من، تجربه، مهارت‌ها،
// فراتر از کدنویسی، فرایند کار، و ارزش‌های حرفه‌ای
import { motion } from "framer-motion";
import type { Dict } from "@/lib/content";
import { useAppDispatch, useAppSelector, setActive } from "@/store";
import { Arrow, ArrowCircle, Chip, Plus, Reveal, SectionHead, spotMove } from "./ui";

/* ---------- نوار متحرک فناوری‌ها (حرف‌های پر و توخالی به‌صورت یک‌درمیان) ---------- */
const TICKER = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "Zustand", "Framer Motion", "Figma"];
export function Ticker() {
  const row = [...TICKER, ...TICKER]; // دو نسخه‌ی یکسان تا حلقه بدون پرش باشد
  return (
    <div dir="ltr" aria-hidden className="overflow-hidden border-y border-line py-5">
      <div className="marquee flex w-max">
        {row.map((t, i) => (
          <span key={i} className={`flex items-center gap-8 pe-8 font-display text-4xl font-bold uppercase md:text-6xl ${i % 2 ? "outline-text" : ""}`}>
            {t}<span className="text-2xl text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- آمار: فقط اعداد تأییدشده از رزومه ---------- */
export function Stats({ d }: { d: Dict }) {
  return (
    <section aria-label="Highlights" className="container-x py-14">
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {d.stats.map((s, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <div onPointerMove={spotMove} className="spot h-full rounded-xl border border-line bg-surface p-5">
              <dd className="font-display text-2xl font-bold leading-tight md:text-3xl">{s.v}</dd>
              <dt className="label mt-3">{s.l}</dt>
            </div>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

/* ---------- ماکت مرورگر/موبایل که با CSS کشیده می‌شود (به‌جای تصویر خالی) ----------
   وقتی اسکرین‌شات واقعی داشتی، محتوای این کامپوننت را با <Image /> عوض کن. */
const URLS: Record<string, string> = { fixino: "fixino.ir", zayon: "zayon.ir", menu: "menu / qr", plant: "plant" };
function Mock({ id }: { id: string }) {
  const bar = (w: string, c = "bg-surface2") => <i className={`block h-2 rounded-full ${c} ${w}`} />;
  return (
    <div className="relative h-full w-full overflow-hidden bg-surface2/50 p-4 md:p-6" dir="ltr">
      <div className="mx-auto h-full max-w-[540px] overflow-hidden rounded-lg border border-line bg-bg shadow-xl transition-transform duration-500 group-hover:-translate-y-1.5">
        {/* نوار مرورگر */}
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          {[0, 1, 2].map((k) => <i key={k} className="h-2 w-2 rounded-full bg-line" />)}
          <span className="ms-3 flex-1 rounded-full bg-surface2 px-3 font-mono text-[9px] leading-4 text-muted">{URLS[id]}</span>
        </div>
        <div className="grid gap-2.5 p-3">
          {id === "fixino" && (<>
            {/* نقشه با نقطه‌ها و سنجاق */}
            <div className="relative h-24 rounded-md border border-line bg-surface2 [background-image:radial-gradient(rgb(var(--line))_1px,transparent_1px)] [background-size:10px_10px] md:h-32">
              <span className="absolute start-[38%] top-[35%] h-3 w-3 rounded-full bg-accent shadow-[0_0_0_6px_rgb(var(--accent)/.2)]" />
              <span className="absolute start-[66%] top-[58%] h-2 w-2 rounded-full bg-pop" />
            </div>
            {[0, 1, 2].map((k) => <div key={k} className="flex items-center gap-2 rounded-md border border-line p-2"><i className="h-6 w-6 rounded bg-accent/25" />{bar("w-1/2")}<i className="ms-auto h-2 w-8 rounded-full bg-accent/60" /></div>)}
          </>)}
          {id === "zayon" && (<>
            <div className="rounded-md bg-accent/20 p-3">{bar("w-2/3", "bg-accent/60")}<div className="mt-2">{bar("w-1/3")}</div></div>
            <div className="grid grid-cols-4 gap-2">{[0, 1, 2, 3].map((k) => <i key={k} className="aspect-square rounded-md border border-line bg-surface2" />)}</div>
            {bar("w-full")}{bar("w-3/4")}
          </>)}
          {id === "menu" && (<>
            <div className="flex gap-1.5">{["w-10", "w-14", "w-12", "w-9"].map((w, k) => <i key={k} className={`h-5 rounded-full ${w} ${k === 0 ? "bg-accent/60" : "bg-surface2"}`} />)}</div>
            {[0, 1, 2].map((k) => <div key={k} className="flex items-center gap-2 border-b border-line pb-2"><i className="h-8 w-8 rounded-md bg-surface2" />{bar("w-2/5")}<i className="ms-auto h-2 w-6 rounded-full bg-pop" /></div>)}
          </>)}
          {id === "plant" && (<>
            <div className="grid grid-cols-3 gap-2">{[0, 1, 2].map((k) => <div key={k} className="rounded-md border border-line p-2"><i className="mx-auto block h-8 w-8 rounded-full bg-accent/30" /><div className="mt-2">{bar("w-full")}</div></div>)}</div>
            {bar("w-1/2", "bg-accent/50")}{bar("w-full")}
          </>)}
        </div>
      </div>
      {/* ماکت موبایل فقط برای پروژه‌ی اصلی */}
      {id === "fixino" && (
        <div className="absolute -bottom-6 end-4 hidden aspect-[9/17] w-[19%] rounded-2xl border-2 border-ink/70 bg-bg p-1.5 shadow-xl transition-transform duration-500 group-hover:-translate-y-2 sm:block">
          <i className="mx-auto mb-1.5 block h-1 w-1/3 rounded-full bg-line" />
          <div className="h-1/3 rounded bg-surface2 [background-image:radial-gradient(rgb(var(--line))_1px,transparent_1px)] [background-size:6px_6px]" />
          <div className="mt-1.5 grid gap-1">{[0, 1, 2, 3].map((k) => <i key={k} className="h-3 rounded bg-surface2" />)}</div>
        </div>
      )}
    </div>
  );
}

/* ---------- پروژه‌ها: گرید Bento؛ Fixino بزرگ‌ترین کارت است ---------- */
const span = ["lg:col-span-7 lg:row-span-2", "lg:col-span-5", "lg:col-span-5", "lg:col-span-12"];
export function Projects({ d }: { d: Dict }) {
  const p = d.projects, dispatch = useAppDispatch(), activeId = useAppSelector((s) => s.projects.activeId); // Redux: کارت فعال
  return (
    <section id="projects" className="container-x py-24 md:py-32">
      <SectionHead index="01" title={p.title} sub={p.sub} />
      <div className="grid gap-4 lg:grid-cols-12">
        {p.list.map((pr, i) => (
          <motion.article key={pr.id} layout onPointerMove={spotMove}
            onHoverStart={() => dispatch(setActive(pr.id))} onHoverEnd={() => dispatch(setActive(null))}
            onFocus={() => dispatch(setActive(pr.id))} onBlur={() => dispatch(setActive(null))}
            animate={{ opacity: activeId && activeId !== pr.id ? 0.55 : 1 }}
            className={`group spot flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-accent/60 ${span[i]} ${i === 3 ? "lg:flex-row" : ""}`}>
            <div className={`relative ${pr.featured ? "aspect-[16/11]" : "aspect-[16/9]"} ${i === 3 ? "lg:aspect-auto lg:w-1/2" : ""}`}>
              <Mock id={pr.id} />
              {pr.featured && <span className="label absolute start-3 top-3 rounded-full bg-pop px-2.5 py-1 !text-black">{p.featured}</span>}
              {/* شماره‌ی بزرگ توخالی */}
              <span aria-hidden dir="ltr" className="outline-text absolute bottom-0 start-4 font-display text-7xl font-bold leading-none opacity-60">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
              <span className="label">{pr.cat}</span>
              <h3 className={`font-display font-bold ${pr.featured ? "text-3xl md:text-5xl" : "text-xl md:text-2xl"}`}>{pr.name}</h3>
              <p className="max-w-[60ch] text-sm text-muted">{pr.desc}</p>
              <div className="flex flex-wrap gap-1.5">{pr.tech.map((t) => <Chip key={t}>{t}</Chip>)}</div>
              {pr.href && <a href={pr.href} target="_blank" rel="noreferrer" className="mt-auto inline-flex min-h-[44px] items-center gap-3 pt-2 text-sm font-medium text-accent">{p.view}<ArrowCircle /></a>}
            </div>
          </motion.article>
        ))}
      </div>
      <a href="#" className="mt-8 inline-flex min-h-[44px] items-center gap-2 text-sm">{p.all}<Arrow /></a>
    </section>
  );
}

/* ---------- درباره من: کارت شناسایی (به‌جای عکس ساختگی) ---------- */
export function About({ d }: { d: Dict }) {
  return (
    <section id="about" className="border-y border-line bg-surface/60">
      <div className="container-x grid items-center gap-14 py-24 md:grid-cols-12 md:py-32">
        <Reveal className="md:col-span-5">
          <div className="group relative mx-auto w-full max-w-[360px] -rotate-2 transition-transform duration-500 hover:rotate-0" dir="ltr">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-bg p-5">
              <div className="grid-bg absolute inset-0" />
              <Plus className="end-3 top-3" />
              <p className="label relative">ID — 001 / Tehran, IR</p>
              <p className="outline-text relative mt-8 font-display text-[9rem] font-bold leading-none">AV</p>
              {/* بارکد تزئینی */}
              <div className="absolute inset-x-5 bottom-5 flex h-10 items-end gap-[3px]">
                {Array.from({ length: 34 }, (_, k) => <i key={k} className="flex-1 bg-ink/70" style={{ height: `${40 + ((k * 37) % 60)}%` }} />)}
              </div>
            </div>
            <span className="absolute -end-3 -top-3 rotate-6 rounded-full bg-pop px-3 py-1 font-mono text-xs font-semibold text-black">React / Next.js</span>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-7">
          <span className="label"><i className="mb-3 block h-px w-16 bg-accent" />02</span>
          <h2 className="mt-3 font-display text-4xl font-bold md:text-6xl">{d.about.title}</h2>
          <p className="mt-6 max-w-[56ch] text-lg text-muted">{d.about.body}</p>
          <a href="#experience" className="mt-6 inline-flex min-h-[44px] items-center gap-3 font-medium text-accent">{d.about.more}<ArrowCircle /></a>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- تجربه: عنوان چسبان در کنار و تایم‌لاین عمودی ---------- */
export function Experience({ d }: { d: Dict }) {
  return (
    <section id="experience" className="container-x grid gap-10 py-24 md:grid-cols-12 md:py-32">
      <div className="md:col-span-4"><div className="md:sticky md:top-28">
        <span className="label"><i className="mb-3 block h-px w-16 bg-accent" />03</span>
        <h2 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">{d.exp.title}</h2>
      </div></div>
      <ol className="relative md:col-span-8">
        <span className="absolute inset-y-2 start-[7px] w-px bg-line" /> {/* خط تایم‌لاین */}
        {d.exp.items.map((e) => (
          <Reveal key={e.co} className="relative ps-10 pb-8">
            <span className="absolute start-0 top-2 h-[15px] w-[15px] rounded-full border-2 border-accent bg-bg" />
            <div onPointerMove={spotMove} className="spot rounded-xl border border-line bg-surface p-5 md:p-6">
              <p className="label">{e.period} · {e.place}</p>
              <h3 className="mt-2 font-display text-2xl font-bold">{e.co}</h3>
              <p className="mt-1 text-accent">{e.role}</p>
              <p className="mt-3 max-w-[60ch] text-muted">{e.desc}</p>
              <ul className="mt-4 grid gap-2 text-sm">{e.points.map((pt) => <li key={pt} className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />{pt}</li>)}</ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/* ---------- مهارت‌ها: گروه‌ها با برچسب‌های قرصی که هاور می‌شوند ---------- */
export function Stack({ d }: { d: Dict }) {
  return (
    <section id="skills" className="border-y border-line bg-surface/60">
      <div className="container-x py-24 md:py-32">
        <SectionHead index="04" title={d.stack.title} />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {d.stack.groups.map((g, gi) => (
            <Reveal key={g.name} delay={gi * 0.04} className={gi === 0 || gi === 3 ? "lg:col-span-3" : "lg:col-span-2"}>
              <div onPointerMove={spotMove} className="spot h-full rounded-xl border border-line bg-bg p-5">
                <p className="label mb-4 flex justify-between"><span>{g.name}</span><span dir="ltr">0{g.items.length}</span></p>
                <ul className="flex flex-wrap gap-2" dir="ltr">
                  {g.items.map((t) => <li key={t} className="flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm transition-colors hover:border-accent hover:bg-accent hover:text-[rgb(var(--on-accent))]"><i className="h-1.5 w-1.5 rounded-full bg-accent" />{t}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- فراتر از کدنویسی ---------- */
export function Beyond({ d }: { d: Dict }) {
  return (
    <section className="container-x py-24 md:py-32">
      <SectionHead index="05" title={d.beyond.title} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {d.beyond.items.map((it, i) => (
          <Reveal key={it.t} delay={i * 0.05}>
            <div onPointerMove={spotMove} className={`spot h-full overflow-hidden rounded-xl border border-line bg-surface p-6 ${i % 2 ? "lg:mt-8" : ""}`}>
              <span aria-hidden dir="ltr" className="outline-text font-display text-6xl font-bold leading-none">0{i + 1}</span>
              <h3 className="mt-8 font-display text-xl font-bold">{it.t}</h3>
              <p className="mt-2 text-sm text-muted">{it.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- فرایند: خطی که هنگام ورود به صفحه کشیده می‌شود (افقی در دسکتاپ، عمودی در موبایل) ---------- */
export function Process({ d }: { d: Dict }) {
  const draw = { initial: { scale: 0 }, whileInView: { scale: 1 }, viewport: { once: true }, transition: { duration: 1.2, ease: "easeOut" as const } };
  return (
    <section className="border-y border-line bg-surface/60">
      <div className="container-x py-24 md:py-32">
        <SectionHead index="06" title={d.process.title} />
        <ol className="relative grid md:grid-cols-4">
          <motion.span {...{ initial: { scaleX: 0 }, whileInView: { scaleX: 1 }, viewport: { once: true }, transition: draw.transition }} className="absolute start-4 end-4 top-4 hidden h-px origin-left bg-accent/60 md:block rtl:origin-right" />
          <motion.span {...{ initial: { scaleY: 0 }, whileInView: { scaleY: 1 }, viewport: { once: true }, transition: draw.transition }} className="absolute bottom-0 start-4 top-4 w-px origin-top bg-accent/60 md:hidden" />
          {d.process.steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.12} className="relative pb-10 ps-14 md:pb-0 md:pe-6 md:ps-0 md:pt-14">
              <span className="absolute start-0 top-0 z-10 grid h-8 w-8 place-items-center rounded-full border border-accent bg-bg font-mono text-xs text-accent" dir="ltr">0{i + 1}</span>
              <h3 className="font-display text-xl font-bold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- ارزش‌های حرفه‌ای (جایگزین نظرات چون نظر تأییدشده‌ای نداریم؛ هرگز نظر ساختگی نمی‌گذاریم) ---------- */
export function Values({ d }: { d: Dict }) {
  return (
    <section className="container-x py-24 md:py-32">
      <SectionHead index="07" title={d.values.title} />
      <ul className="border-t border-line">
        {d.values.items.map((v, i) => (
          <li key={v} className="group flex items-center justify-between gap-4 border-b border-line py-5 transition-colors hover:bg-surface/60 md:px-4">
            <span className="font-display text-2xl font-bold transition-transform group-hover:translate-x-2 rtl:group-hover:-translate-x-2 md:text-4xl">{v}</span>
            <span className="label" dir="ltr">0{i + 1}</span>
          </li>
        ))}
      </ul>
      <p className="label mt-6">{d.values.note}</p>
    </section>
  );
}
