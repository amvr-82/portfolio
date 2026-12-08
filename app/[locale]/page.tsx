// صفحه اصلی (/en و /fa): ترتیب بخش‌ها را اینجا مشخص می‌کنیم. متن‌ها همه در lib/content.ts هستند.
import { isLocale } from "@/lib/i18n";
import { dict } from "@/lib/content";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { Ticker, Stats, Projects, About, Experience, Stack, Beyond, Process, Values } from "@/components/Sections";
import { Contact, Footer } from "@/components/Closing";

export default function Home({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound(); // زبان نامعتبر → ۴۰۴
  const l = params.locale, d = dict[l];
  return (
    <>
      <Navbar locale={l} d={d} />
      <main>
        <Hero locale={l} d={d} />
        <Ticker />
        <Stats d={d} />
        <Projects d={d} />
        <About d={d} />
        <Experience d={d} />
        <Stack d={d} />
        <Beyond d={d} />
        <Process d={d} />
        <Values d={d} />
        <Contact d={d} />
      </main>
      <Footer locale={l} d={d} />
    </>
  );
}
