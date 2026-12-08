// لایه اصلی هر زبان: فونت‌های انگلیسی، جهت صفحه (rtl/ltr)، متادیتا، و اسکریپت جلوگیری از پرش تم
import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { isLocale, dirOf, locales } from "@/lib/i18n";
import { NAME } from "@/lib/content";
import Providers from "@/components/Providers";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const generateStaticParams = () => locales.map((locale) => ({ locale }));
export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const l = isLocale(params.locale) ? params.locale : "en";
  return { title: `${NAME[l]} — Front-End Developer`, description: "React & Next.js front-end developer." };
}

// Runs before paint: no theme flash.
const themeScript = `try{var t=localStorage.getItem('av-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.classList.toggle('dark',t==='dark')}catch(e){}`;

export default function RootLayout({ children, params }: { children: React.ReactNode; params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  return (
    <html lang={params.locale} dir={dirOf(params.locale)} suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
